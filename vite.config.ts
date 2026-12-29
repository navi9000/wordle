import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { VitePWA } from "vite-plugin-pwa"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      includeAssets: ["favicon.ico", "icon256.png", "icon512.png"],
      manifest: {
        name: "Wordle",
        short_name: "Wordle",
        description:
          "A well-known game where you need to guess a 5-letter word",
        display: "fullscreen",
        theme_color: "#cddef9",
        background_color: "#cddef9",
        start_url: "/wordle/",
        icons: [
          {
            src: "icon512.png",
            type: "image/png",
            sizes: "512x512",
          },
          {
            src: "icon256.png",
            type: "image/png",
            sizes: "256x256",
          },
          {
            src: "icon128.png",
            type: "image/png",
            sizes: "128x128",
          },
          {
            src: "icon64.png",
            type: "image/png",
            sizes: "64x64",
          },
          {
            src: "icon32.png",
            type: "image/png",
            sizes: "32x32",
          },
        ],
      },
    }),
  ],
  base: "/wordle/",
})
