import { defineConfig } from "vite-plus";

export default defineConfig({
  test: {
    globals: true,
  },
  pack: {
    dts: {
      tsgo: true,
    },
    exports: true,
  },
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      "typescript/no-unsafe-call": "error",
    },
  },
  fmt: {},
});
