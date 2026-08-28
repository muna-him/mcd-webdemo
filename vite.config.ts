import devServer from "@hono/vite-dev-server"
import path from "path"
const __dirname = import.meta.dirname
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'plugin-inspect-react-code'

export default defineConfig(({ mode }) => ({
  plugins: [
    devServer({ entry: "api/boot.ts", exclude: [/^\/(?!api\/).*$/] }),
    ...(mode === "development" ? [inspectAttr()] : []),
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@contracts": path.resolve(__dirname, "./contracts"),
      "@db": path.resolve(__dirname, "./db"),
      "db": path.resolve(__dirname, "./db"),
    },
  },
  envDir: path.resolve(__dirname),
  build: {
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined
          if (id.includes("gsap")) return "animation"
          if (id.includes("lucide-react")) return "icons"
          if (id.includes("@radix-ui") || id.includes("cmdk") || id.includes("vaul")) return "ui"
          if (id.includes("@tanstack") || id.includes("@trpc") || id.includes("superjson")) return "data"
          if (id.includes("@supabase")) return "supabase"
          if (id.includes("zod")) return "validation"
          if (id.includes("sonner")) return "notifications"
          if (id.includes("react") || id.includes("react-dom")) return "vendor"
          return undefined
        },
      },
    },
  },
  server: {
    port: 3000,
    allowedHosts: true,
  },
}))
