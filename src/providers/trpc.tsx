import { createTRPCReact } from "@trpc/react-query";
import { httpBatchLink } from "@trpc/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import superjson from "superjson";
import type { AppRouter } from "../../api/router";
import type { ReactNode } from "react";

export const trpc = createTRPCReact<AppRouter>();

function shouldLoadSupabase(): boolean {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname;
  if (path.startsWith("/admin") || path === "/login") return true;
  try {
    return Object.keys(window.localStorage).some(
      (k) => k.startsWith("sb-") && k.endsWith("-auth-token"),
    );
  } catch {
    return false;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
      refetchOnMount: "always",
      refetchOnWindowFocus: true,
      retry: 1,
    },
  },
});
const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: "/api/trpc",
      transformer: superjson,
      async fetch(input, init) {
        const existingHeaders = new Headers(init?.headers as HeadersInit);
        if (shouldLoadSupabase()) {
          const { supabase } = await import("@/lib/supabase");
          const { data } = await supabase.auth.getSession();
          const token = data.session?.access_token;
          if (token) {
            existingHeaders.set("Authorization", `Bearer ${token}`);
          }
        }
        existingHeaders.set("x-requested-with", "fetch");
        return globalThis.fetch(input, {
          ...(init ?? {}),
          credentials: "include",
          headers: existingHeaders,
          signal: init?.signal ?? AbortSignal.timeout(12_000),
        });
      },
    }),
  ],
});

export function TRPCProvider({ children }: { children: ReactNode }) {
  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </trpc.Provider>
  );
}
