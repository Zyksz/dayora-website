// Remotion CLI config (used by `npm run video:*`, never by Next.js).
import path from "node:path";
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
// GPU-backed WebGL is much faster than the default software renderer for the 3D scenes.
Config.setChromiumOpenGlRenderer("angle");
Config.setEntryPoint("remotion/index.ts");

// Resolve the "@/..." alias the Next.js app uses, so the video can share its components.
Config.overrideWebpackConfig((config) => ({
  ...config,
  resolve: {
    ...config.resolve,
    alias: {
      ...(config.resolve?.alias ?? {}),
      "@": path.resolve(process.cwd())
    }
  }
}));
