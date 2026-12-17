/// <reference types="vite/client" />
// Este archivo centraliza todas las imágenes del sitio.
// Para usar tus propias imágenes:
// 1. Sube los archivos a la carpeta 'public/assets/images/[seccion]/' correspondiente.
// 2. Comenta la línea 'remote' y descomenta la línea 'local'.

const BASE = import.meta.env.BASE_URL;

export interface HeroImage {
  src: string;
  alt: string;
  /** Punto focal para object-position (qué parte de la foto se prioriza al recortar). */
  position?: string;
}

export const IMAGES = {
  logo: {
    // Usamos la base URL de Vite para que funcione en cualquier ruta (local o GitHub Pages)
    dark: `${BASE}assets/images/logo/logo1.png`,
    light: `${BASE}assets/images/logo/logo2.png`,
    alt: 'Control-X Logo',
  },
  hero: {
    // Fotos del slider de inicio (originales en /fotos, optimizadas a 2000px).
    ceva: { src: `${BASE}assets/images/hero/hero-01.jpg`, alt: 'Stand de Ceva con iluminación neón', position: '62% 55%' },
    dispocel: { src: `${BASE}assets/images/hero/hero-02.jpg`, alt: 'Stand de Dispocel y Von Franken', position: '55% 50%' },
    bertotto: { src: `${BASE}assets/images/hero/hero-03.jpg`, alt: 'Stand exterior de Bertotto Boglione', position: '60% 45%' },
    cluster: { src: `${BASE}assets/images/hero/hero-04.jpg`, alt: 'Stand del Clúster Petróleo, Gas y Minería de Córdoba', position: '55% 50%' },
    clusterOil: { src: `${BASE}assets/images/hero/hero-05.jpg`, alt: 'Stand del Clúster con soluciones Oil & Gas', position: '55% 50%' },
    gerbaudo: { src: `${BASE}assets/images/hero/hero-06.jpg`, alt: 'Stand de Metalúrgica Gerbaudo', position: '55% 50%' },
    dayco: { src: `${BASE}assets/images/hero/hero-07.jpg`, alt: 'Stand de Dayco con exhibidores iluminados', position: '45% 50%' },
    johnnie: { src: `${BASE}assets/images/hero/hero-08.jpg`, alt: 'Estructura con pantallas LED de Johnnie Walker', position: '55% 45%' },
    vetanco: { src: `${BASE}assets/images/hero/hero-09.jpg`, alt: 'Stand de Vetanco con pérgola de madera', position: '60% 50%' },
  } satisfies Record<string, HeroImage>,
  about: {
    workspace: {
      // Lámina de bocetos de un stand (generada con IA a partir de una foto de un stand de Control X)
      local: `${BASE}assets/images/about/boceto-stand.jpg`,
      remote: "https://picsum.photos/id/600/800/800",
      alt: "Lámina de bocetos de un stand de Control X: vista general, uniones de la estructura, mostrador, cartel y panel con sus encastres",
    },
  },
};

export interface Project {
  src: string;
  /** Tamaño real de la foto optimizada: el carrusel respeta su proporción. */
  w: number;
  h: number;
  /** Stand (cliente), evento y año, tal como figuran en el nombre de cada foto. */
  stand: string;
  event: string;
  year: string;
}

// Fotos de D:\Desktop\Carrousel, optimizadas a 1600 px. Ordenadas para no repetir cliente seguido.
const P = (file: string, w: number, h: number, stand: string, event: string, year: string): Project => ({
  src: `${BASE}assets/images/proyectos/${file}.jpg`,
  w,
  h,
  stand,
  event,
  year,
});

export const PROJECTS: Project[] = [
  P('ceva-irac-2026', 1600, 1067, 'Ceva', 'IRAC', '2026'),
  P('capemi-expo-mecanica-2026', 1280, 814, 'Capemi', 'Expo Mecánica', '2026'),
  P('dayco-expo-mecanica-2026', 1280, 960, 'Dayco', 'Expo Mecánica', '2026'),
  P('johnnie-walker-cosquin-rock-2026', 960, 1280, 'Johnnie Walker', 'Cosquín Rock', '2026'),
  P('cluster-cordoba-aog-2026', 1600, 1205, 'Clúster Córdoba', 'AOG', '2026'),
  P('tecnoimagen-cadi-2024', 1280, 720, 'Tecnoimagen', 'CADI', '2024'),
  P('capemi-expo-mecanica-2026-02', 1280, 960, 'Capemi', 'Expo Mecánica', '2026'),
  P('von-franken-irac-2026', 1600, 1280, 'Von Franken', 'IRAC', '2026'),
  P('dayco-expo-mecanica-2026-02', 1280, 960, 'Dayco', 'Expo Mecánica', '2026'),
  P('astrazeneca-aaoc-2023', 1600, 900, 'AstraZeneca', 'AAOC', '2023'),
];

// Helper para obtener la url activa
export const getImg = (imgObj: any) => {
  if (imgObj.dark || imgObj.light) {
    return imgObj.dark; // Por defecto devolvemos dark, los componentes manejarán el cambio
  }
  return imgObj.local || imgObj.remote;
};
