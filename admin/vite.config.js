import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
// export default {
//   server: { proxy: { "/tasks": "http://localhost:3000" } }
// };