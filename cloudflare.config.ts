import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "picx",
    entrypoint: "worker/index.ts",
    compatibilityDate: "2026-11-17",
    env: {
      ASSETS: bindings.assets(),
    },
    assets: {
      runWorkerFirst: true,
    },
  },
});
