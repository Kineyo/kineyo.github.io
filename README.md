# Portafolio — Kineyo (`kineyo.github.io`)

Portafolio personal de **Kineyo**, enfocado en modelos de Inteligencia Artificial ligeros (*Sparse MoE*), agentes 100% locales (`ollama` / `llama.cpp`) y desarrollo de sistemas nativos de alto rendimiento (`Rust`, `C++20`, `C11`, `Lua`, `Python`, `Kotlin`).

## Estructura del Proyecto

```text
kineyo.github.io/
├── index.html          # Página principal semántica (SEO, Open Graph, JSON-LD)
├── css/
│   └── styles.css      # Hoja de estilos modular (WCAG AA, responsive, reduced-motion)
├── js/
│   ├── data.js         # Fuente única de verdad (proyectos, lenguajes y stack)
│   └── main.js         # Renderizado seguro DOM, filtros, menú accesible y scroll reveal
├── assets/
│   └── img/            # Imágenes WebP optimizadas, favicons y vista previa Open Graph
├── Kofu_Premium.html   # Página independiente de servicios digitales
├── Kofu_lite.html      # Versión ultraligera de texto rápido
└── file.html           # Selector de versión
```

## Ejecución Local

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000` en tu navegador.
