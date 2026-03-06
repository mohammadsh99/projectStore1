import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // this mean where you see /api conect with
      //"http://localhost:5000" to be :
      //"http://localhost:5000/api...
      "/api": {
        target: "http://localhost:5000",
      },
    },
  },
});
