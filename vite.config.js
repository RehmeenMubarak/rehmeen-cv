import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [plugin()],
    server: {
        port: 5173,
        open: true,
    },
    watch: {
        ignored: ['**/.vs/**']
    }
})