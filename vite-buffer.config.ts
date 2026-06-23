import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";

// Buffer shim contents: globalThis.Buffer is available in workerd via nodejs_compat
const bufferShimContents = `
export const { Buffer, Blob, atob, btoa, constants, kMaxLength, kStringMaxLength, resolveObjectURL } = globalThis;
export const SlowBuffer = globalThis.Buffer;
export const isBuffer = (b) => globalThis.Buffer.isBuffer(b);
export const INSPECT_MAX_BYTES = 50;
export default globalThis.Buffer;
`;

const bufferShimPlugin = {
  name: "buffer-shim",
  setup(build: any) {
    build.onResolve({ filter: /^buffer\/$/ }, () => ({
      namespace: "buffer-shim",
      path: "buffer-shim",
    }));
    build.onLoad({ filter: /.*/, namespace: "buffer-shim" }, () => ({
      contents: bufferShimContents,
      loader: "js",
    }));
  },
};

export default defineConfig({
  plugins: [cloudflare()],
  environments: {
    workers_casbin: {
      optimizeDeps: {
        esbuildOptions: {
          plugins: [bufferShimPlugin],
        },
      },
    },
  },
});
