/**
 * Fuente única de verdad para el portafolio de Kineyo.
 * Datos verificados desde https://github.com/Kineyo (excluyendo repos vacíos,
 * forks de terceros, código vendored y proyectos educativos excluidos).
 */
(function (global) {
    'use strict';

    const TERMINAL_WORDS = [
        'Kaze-MoE',
        'Rust',
        'C++20',
        'Python',
        'Lua 5.4',
        'Kotlin',
        'llama.cpp',
        'PyTorch',
        'Wayland',
        'Ollama'
    ];

    const PROJECT_CATEGORIES = [
        { id: 'all', label: 'Todos' },
        { id: 'ia', label: 'IA & LLM' },
        { id: 'sistemas', label: 'Sistemas & OS' },
        { id: 'mobile', label: 'Mobile & Desktop' },
        { id: 'multimedia', label: 'Multimedia & Juegos' }
    ];

    const LANGUAGES = [
        { name: 'C++', category: 'Sistemas y Rendimiento', color: '#f34b7d' },
        { name: 'Rust', category: 'Sistemas y Rendimiento', color: '#dea584' },
        { name: 'C', category: 'Sistemas y Rendimiento', color: '#7c8ea6' },
        { name: 'Lua', category: 'Sistemas y Scripting', color: '#3b82f6' },
        { name: 'Python', category: 'IA y Automatización', color: '#3776ab' },
        { name: 'Kotlin', category: 'Móvil Android', color: '#a97bff' },
        { name: 'JavaScript', category: 'Web e Interfaz', color: '#f1e05a' },
        { name: 'HTML/CSS', category: 'Web e Interfaz', color: '#e34c26' },
        { name: 'Shell', category: 'Linux y Automatización', color: '#89e051' },
        { name: 'C#', category: 'Videojuegos', color: '#22c55e' },
        { name: 'GLSL', category: 'Gráficos OpenGL', color: '#5686a5' },
        { name: 'QML', category: 'Interfaces Qt/Linux', color: '#41cd52' }
    ];

    const TECH_GROUPS = [
        {
            title: 'IA, Inferencia y Frameworks',
            items: [
                'PyTorch',
                'llama.cpp / GGUF',
                'Ollama',
                'FastAPI',
                'Jetpack Compose',
                'GTK3 / Cairo',
                'OpenGL',
                'Streamlit',
                'InsightFace'
            ]
        },
        {
            title: 'Sistemas, Compilación y Entorno',
            items: [
                'Linux / Wayland',
                'COSMIC Desktop',
                'CMake',
                'Cargo',
                'Android NDK',
                'FFmpeg',
                'OpenXML (DOCX/PPTX)',
                'Git / GitHub Actions'
            ]
        }
    ];

    const PROJECTS = [
        {
            id: 'kaze-moe',
            title: 'Kaze-MoE',
            kicker: 'Modelo Fundacional · Sparse MoE',
            category: 'ia',
            featured: true,
            stars: 0,
            description:
                'Modelo fundacional ligero Sparse Mixture-of-Experts (Kaze-1B-A300M y Kaze-4.7B-A530M) entrenado desde cero para inferencia Edge en CPU x86_64/ARM64 sin GPU. Arquitectura estilo DeepSeek (1 experto compartido + 7 enrutados Top-2, balanceo Aux-Loss-Free, GQA 3:1, SwiGLU y tokenizador BPE propio de 32K) con exportación a GGUF y Safetensors.',
            image: 'assets/img/kaze-moe.avif',
            imageAlt: 'Logotipo oficial de Kaze-MoE sobre fondo oscuro',
            imageFit: 'contain',
            languages: ['Python'],
            tags: ['Python', 'PyTorch', 'Sparse MoE', 'GGUF', 'Edge AI'],
            links: [
                {
                    label: 'GitHub',
                    url: 'https://github.com/Kineyo/Kaze-MoE',
                    icon: 'github',
                    primary: true
                }
            ]
        },
        {
            id: 'proyecto-mako',
            title: 'MAKO Tactical Exocortex',
            kicker: 'Exocórtex IA · HUD GPU 60 FPS',
            category: 'sistemas',
            featured: true,
            stars: 0,
            description:
                'Exocórtex de IA táctico y HUD operativo acelerado por GPU (OpenGL a 60 FPS) sobre Linux x86_64. Construido con arquitectura nativa de 5 anillos en Rust, C11, C++20, Lua 5.4 y shaders GLSL con optimización SIMD AVX2+FMA, binario de ~15 MB y cero dependencias de Python, JVM o Node.js.',
            image: 'assets/img/mako.avif',
            imageAlt: 'Banner táctico de MAKO Tactical Exocortex',
            imageFit: 'cover',
            languages: ['Rust', 'C', 'C++', 'Lua', 'GLSL'],
            tags: ['Rust', 'C++20', 'C11', 'Lua 5.4', 'GLSL', 'OpenGL', 'AVX2+FMA'],
            links: [
                {
                    label: 'GitHub',
                    url: 'https://github.com/Kineyo/proyecto-mako',
                    icon: 'github',
                    primary: true
                }
            ]
        },
        {
            id: 'proyecto-kofu',
            title: 'Proyecto Kofu',
            kicker: 'Suite Ofimática IA 100% Offline',
            category: 'ia',
            featured: true,
            stars: 0,
            description:
                'Asistente autónomo multiplataforma que genera documentos .docx y presentaciones .pptx sin internet ni Office instalado, con ingesta documental validada por Magic Numbers. Incluye main (v1.5 Python/FastAPI), la edición nativa kofu-cpp (v2.0 en C++20/C con <30 MB RAM) y la variante experimental LarIA-(Beta) / Proyecto Hino.',
            image: 'assets/img/kofu.avif',
            imageAlt: 'Banner de Proyecto Kofu, generador offline de documentos con IA',
            imageFit: 'cover',
            languages: ['Python', 'C++', 'C', 'JavaScript', 'HTML/CSS', 'Shell'],
            tags: ['Python', 'FastAPI', 'C++20', 'Ollama', 'OpenXML', 'LarIA-(Beta)'],
            links: [
                {
                    label: 'GitHub (main)',
                    url: 'https://github.com/Kineyo/Proyecto_Kofu',
                    icon: 'github',
                    primary: true
                },
                {
                    label: 'kofu-cpp v2.0',
                    url: 'https://github.com/Kineyo/Proyecto_Kofu/tree/kofu-cpp',
                    icon: 'branch',
                    primary: false
                },
                {
                    label: 'LarIA-(Beta) / Hino',
                    url: 'https://github.com/Kineyo/Proyecto_Kofu/tree/LarIA-(Beta)',
                    icon: 'branch',
                    primary: false
                }
            ]
        },
        {
            id: 'kofu-mobile',
            title: 'Kofu Mobile v2.1.5',
            kicker: 'IA On-Device · Android ARM64',
            category: 'mobile',
            featured: false,
            stars: 2,
            description:
                'Asistente de IA portátil para Android 8.0+ (antes Proyecto Nara) que funciona 100% on-device sin servidores ni suscripciones. Ejecuta modelos .GGUF en arquitectura ARM64-v8a combinando interfaz en Kotlin con Jetpack Compose y backend nativo en C++20 NDK r26 sobre llama.cpp.',
            image: 'assets/img/kofu-mobile.avif',
            imageAlt: 'Banner de Kofu Mobile v2.1.5 para Android',
            imageFit: 'cover',
            languages: ['Kotlin', 'C++'],
            tags: ['Kotlin', 'Jetpack Compose', 'C++20 NDK', 'llama.cpp', 'GGUF'],
            links: [
                {
                    label: 'GitHub',
                    url: 'https://github.com/Kineyo/Kofu_Mobile',
                    icon: 'github',
                    primary: true
                },
                {
                    label: 'Modelo en Hugging Face',
                    url: 'https://huggingface.co/shebxyd/kofu-v2-edge',
                    icon: 'external',
                    primary: false
                }
            ]
        },
        {
            id: 'proyecto-kiru',
            title: 'Proyecto Kiru v2.0',
            kicker: 'Sandbox Autónomo & Auditoría IA',
            category: 'sistemas',
            featured: false,
            stars: 0,
            description:
                'Estudio de IA local con control autónomo de consola en sandbox, firewall anti-destructivo, planificación obligatoria de ejecución e instalador de modelos de Hugging Face vía Ollama (qwen3.5). Impulsado por núcleos nativos en C++20 y Rust con interfaz gráfica web offline.',
            image: 'assets/img/kiru.avif',
            imageAlt: 'Banner de Proyecto Kiru v2.0, sandbox autónomo con IA',
            imageFit: 'cover',
            languages: ['C++', 'Rust', 'JavaScript', 'HTML/CSS', 'Shell'],
            tags: ['C++20', 'Rust', 'JavaScript', 'Ollama', 'Sandbox', 'Seguridad'],
            links: [
                {
                    label: 'GitHub',
                    url: 'https://github.com/Kineyo/Proyecto-Kiru',
                    icon: 'github',
                    primary: true
                }
            ]
        },
        {
            id: 'kitsu-widget',
            title: 'Kitsu Widget v3.0',
            kicker: 'Compañero de Escritorio · Wayland',
            category: 'mobile',
            featured: false,
            stars: 0,
            description:
                'Asistente de escritorio híbrido ultraligero (<50 MB RAM) con motor Wayland nativo en C11 (zwlr_layer_shell_v1 OVERLAY), suite GTK3/Cairo en Lua 5.3, animaciones PNG interactivas con física de alzado e inferencia local acotada a 3 núcleos (llama.cpp + LiquidAI/LFM3-1.7B).',
            image: 'assets/img/kitsu.avif',
            imageAlt: 'Banner de Kitsu Desktop AI Companion v3.0',
            imageFit: 'cover',
            languages: ['Lua', 'C', 'C++', 'Shell', 'Python', 'JavaScript', 'HTML/CSS'],
            tags: ['Lua 5.3', 'C11', 'Wayland', 'GTK3 / Cairo', 'llama.cpp'],
            links: [
                {
                    label: 'GitHub',
                    url: 'https://github.com/Kineyo/kitsu-widget',
                    icon: 'github',
                    primary: true
                }
            ]
        },
        {
            id: 'defokos',
            title: 'DefokOS // Utane Uta',
            kicker: 'Distribución Linux · COSMIC Desktop',
            category: 'sistemas',
            featured: false,
            stars: 1,
            description:
                'Distribución Linux personalizada basada en Pop!_OS 24.04 LTS con escritorio COSMIC y temática visual inspirada en Utane Uta / Defoko. Automatiza la construcción de ISO en chroot con soporte APT, Flatpak, AppImage (FUSE), arquitectura i386, Kitty, VSCodium y suite de audio PipeWire DSP.',
            image: 'assets/img/defokos.avif',
            imageAlt: 'Pantalla de arranque personalizada de DefokOS',
            imageFit: 'cover',
            languages: ['Shell', 'Python', 'QML'],
            tags: ['Bash / Shell', 'Python', 'QML', 'Linux', 'COSMIC Desktop'],
            links: [
                {
                    label: 'GitHub',
                    url: 'https://github.com/Kineyo/DefokOS',
                    icon: 'github',
                    primary: true
                }
            ]
        },
        {
            id: 'project-kroma',
            title: 'Project Kroma',
            kicker: 'Suite Multimedia con IA Local',
            category: 'multimedia',
            featured: false,
            stars: 0,
            description:
                'Conjunto de herramientas locales de organización y edición multimedia impulsadas por Ollama y organizadas por ramas: Fotos-Estable (CLI con InsightFace + Llama 3), Fotos-v2 (Streamlit multi-núcleo con Llama 3.2) y Videos-Estable (estabilización FFmpeg + análisis visual con LLaVA).',
            image: 'assets/img/kroma.avif',
            imageAlt: 'Banner de Project Kroma para edición multimedia local',
            imageFit: 'cover',
            languages: ['Python'],
            tags: ['Python', 'FFmpeg', 'Streamlit', 'InsightFace', 'Ollama / LLaVA'],
            links: [
                {
                    label: 'GitHub',
                    url: 'https://github.com/Kineyo/Project_Kroma',
                    icon: 'github',
                    primary: true
                }
            ]
        },
        {
            id: '55shg4m',
            title: '55shG4M-',
            kicker: 'Juego Independiente · Danmaku',
            category: 'multimedia',
            featured: false,
            stars: 0,
            description:
                'Videojuego de disparos vertical estilo danmaku (bullet-hell) inspirado en Touhou Project, con patrones complejos de balas y múltiples implementaciones en C++ (CMake), C# y Python para explorar arquitectura de videojuegos y manejo de memoria desde cero.',
            image: 'assets/img/55shg4m.avif',
            imageAlt: 'Captura de pantalla del juego danmaku 55shG4M-',
            imageFit: 'cover',
            languages: ['C++', 'C#', 'C', 'Python'],
            tags: ['C++', 'C#', 'C', 'CMake', 'Python', 'Game Dev'],
            links: [
                {
                    label: 'GitHub',
                    url: 'https://github.com/Kineyo/55shG4M-',
                    icon: 'github',
                    primary: true
                }
            ]
        }
    ];

    global.PORTFOLIO_DATA = {
        TERMINAL_WORDS,
        PROJECT_CATEGORIES,
        LANGUAGES,
        TECH_GROUPS,
        PROJECTS
    };
})(window);
