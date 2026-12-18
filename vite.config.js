import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
export default defineConfig({plugins:[react()],build:{rollupOptions:{input:{honeybuns:resolve(__dirname,'index.html'),rose117:resolve(__dirname,'src/experiences/rose117.html')}}}});
