# CloudOps para GitHub Pages

Estructura:
```text
cloudops/
├── index.html
├── README.md
└── src/
    ├── main.js
    └── styles.css
```

Sube todos los archivos y carpetas a la raíz del repositorio. En Settings > Pages elige Deploy from a branch, rama `main`, carpeta `/ (root)`.

Las rutas `./src/...` son relativas y funcionan en repositorios de proyecto de GitHub Pages.

Esta entrega separa HTML, CSS y JavaScript. La navegación básica funciona; el inicio de sesión y la conexión real con Azure/AWS todavía no están configurados.
