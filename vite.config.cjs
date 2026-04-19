import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],

  // ✅ مسیرهای کوتاه
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      "@components": path.resolve(__dirname, "src/components"),
      "@data": path.resolve(__dirname, "src/data"),
      "@assets": path.resolve(__dirname, "src/assets"),
      "@config": path.resolve(__dirname, "src/config"),
    },
  },

  // ✅ تنظیم پراکسی وردپرس یا پشتیبان
  server: {
    proxy: {
      "/wp-json": {
        target: "https://nexbay.co/",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
