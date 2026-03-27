import vinext from "vinext";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig(async ({ command }) => {
  const plugins = [tailwindcss(), vinext()];

  // Nitro is only needed for production builds (Vercel deployment)
  if (command === "build") {
    const { nitro } = await import("nitro/vite");
    plugins.push(nitro());
  }

  return { plugins };
});
