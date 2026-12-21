import { createTRPCReact } from "@trpc/react-query";
import { httpBatchLink } from "@trpc/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import superjson from "superjson";
import { supabase } from "@/lib/supabase";
import type { AppRouter } from "../../api/router";
import type { ReactNode } from "react";

export const trpc = createTRPCReact<AppRouter>();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: "/api/trpc",
      transformer: superjson,
      async fetch(input, init) {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;
        const existingHeaders = new Headers(init?.headers as HeadersInit);
        if (token) {
          existingHeaders.set("Authorization", `Bearer ${token}`);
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
