import typescript from "@rollup/plugin-typescript";
import commonjs from "@rollup/plugin-commonjs";
import resolve from "@rollup/plugin-node-resolve";
import external from "rollup-plugin-peer-deps-external";

const sharedOutput = {
  preserveModules: true,
  preserveModulesRoot: "src",
  sourcemap: true,
  exports: "named",
};

export default {
  input: "src/index.ts",
  output: [
    {
      ...sharedOutput,
      dir: "dist/esm",
      format: "es",
      entryFileNames: "[name].mjs",
    },
    {
      ...sharedOutput,
      dir: "dist/cjs",
      format: "cjs",
      entryFileNames: "[name].js",
    },
  ],
  plugins: [
    external(),
    resolve(),
    typescript({
      tsconfig: "./tsconfig.json",
      compilerOptions: {
        noEmit: false,
        declaration: false,
        declarationDir: undefined,
      },
      exclude: ["**/*.test.ts", "**/*.test.tsx", "src/setupTests.ts"],
    }),
    commonjs(),
  ],
  external: ["react", "react-dom", "react/jsx-runtime"],
};
