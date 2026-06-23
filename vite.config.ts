import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { nodePolyfills } from 'vite-plugin-node-polyfills';

export default defineConfig({
  plugins: [
    cloudflare(),
    nodePolyfills({ globals: { Buffer: true } })
  ],
});
