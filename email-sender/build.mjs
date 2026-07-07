import { build } from "esbuild";
import { mkdirSync } from "fs";

// Ensure the output directory exists (it's gitignored and won't be present on a
// fresh checkout until after the first build).
mkdirSync("../terraform/lambda-build", { recursive: true });

await build({
  entryPoints: ["src/index.ts"],
  outfile: "../terraform/lambda-build/index.js",
  bundle: true,
  platform: "node",
  target: "node22",
  format: "cjs",
  jsx: "automatic",
  // The AWS SDK is available in the Lambda Node 22 runtime — don't bundle it.
  // Everything else (nodemailer, react, @react-email/*) is bundled in.
  external: ["@aws-sdk/*"],
  // Production build — don't include source maps to keep the bundle small.
  sourcemap: false,
  minify: false,
});

console.log("✓ Bundle written to terraform/lambda-build/index.js");
