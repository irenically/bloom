import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({base: process.env.VITE_BASE_PATH || '/',plugins:[react(),VitePWA({registerType:'prompt',manifest:{name:'Bloom',short_name:'Bloom',description:'Личное пространство для заботы о себе',start_url:'.',scope:'.',display:'standalone',background_color:'#FAF7F2',theme_color:'#FAF7F2',icons:[{src:'icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]},workbox:{navigateFallback:'index.html',runtimeCaching:[]}})]});
