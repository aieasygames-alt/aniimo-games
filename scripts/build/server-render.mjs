import { build } from "vite";
import react from "@vitejs/plugin-react";
await build({configFile: false, plugins: [react()], logLevel: "warn", build: {ssr: "src/prerender.jsx", outDir: ".prerender", emptyOutDir: true, rollupOptions: {output: {entryFileNames: "render.mjs"}}}});
