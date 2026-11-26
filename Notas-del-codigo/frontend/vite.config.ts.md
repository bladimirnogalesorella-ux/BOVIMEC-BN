# frontend/vite.config.ts

Configuración del proyecto, sus herramientas o sus dependencias.

[Abrir el archivo del proyecto](../../frontend/vite.config.ts)

22 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { defineConfig } from 'vite' ` | Importa los símbolos indicados desde ` vite `. |
| 3 | ` import react from '@vitejs/plugin-react' ` | Importa los símbolos indicados desde ` @vitejs/plugin-react `. |
| 4 | ` import tailwindcss from '@tailwindcss/vite' ` | Importa los símbolos indicados desde ` @tailwindcss/vite `. |
| 6 | ` // Keep the browser's Host for Django's same-origin validation. ` | Comentario que describe ` Keep the browser's Host for Django's same-origin validation. `. |
| 7 | ` const djangoProxy = { target: 'http://127.0.0.1:8000', changeOrigin: false } ` | Declara ` djangoProxy ` y le asigna ` { target: 'http://127.0.0.1:8000', changeOrigin: false } `. |
| 9 | ` export default defineConfig({ ` | Invoca ` defineConfig ` con los argumentos indicados. |
| 10 | ` cacheDir: '.vite-preview', ` | Especifica el valor o tipo de ` cacheDir ` mediante ` '.vite-preview' `. |
| 11 | ` plugins: [ ` | Especifica el valor o tipo de ` plugins ` mediante ` [ `. |
| 12 | ` react(), ` | Invoca ` react ` con los argumentos indicados. |
| 13 | ` tailwindcss(), ` | Invoca ` tailwindcss ` con los argumentos indicados. |
| 14 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 15 | ` server: { ` | Especifica el valor o tipo de ` server ` mediante ` { `. |
| 16 | ` host: true, ` | Especifica el valor o tipo de ` host ` mediante ` true `. |
| 17 | ` port: 5174, ` | Especifica el valor o tipo de ` port ` mediante ` 5174 `. |
| 18 | ` allowedHosts: true, ` | Especifica el valor o tipo de ` allowedHosts ` mediante ` true `. |
| 19 | ` proxy: { ` | Especifica el valor o tipo de ` proxy ` mediante ` { `. |
| 20 | ` '/api': { ...djangoProxy }, ` | Incluye ` '/api': { ...djangoProxy } ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` '/graphql': { ...djangoProxy }, ` | Incluye ` '/graphql': { ...djangoProxy } ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` '/admin': { ...djangoProxy }, ` | Incluye ` '/admin': { ...djangoProxy } ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 24 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 25 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
