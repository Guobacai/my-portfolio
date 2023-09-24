import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  define: {
    global: {}, // https://github.com/aws-amplify/amplify-js/issues/11175#issuecomment-1500702662
  }
})
