import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base './' : uygulama hem kendi domaininde hem /preview/<slug>/ altinda calisir.
export default defineConfig({ base: './', plugins: [react(), tailwindcss()], build: { outDir: 'dist' } });
