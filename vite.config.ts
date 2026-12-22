import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages(https://<id>.github.io/<repo>/) 배포 시 하위 경로 지원
  base: process.env.BASE_PATH || "/",
  plugins: [react(), tailwindcss()],
  server: {
    // Docker(Windows 볼륨 마운트)에서도 파일 변경을 감지하도록 polling 사용
    watch: { usePolling: process.env.CHOKIDAR_USEPOLLING === "true" },
  },
});
