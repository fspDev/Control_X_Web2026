import React, { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

/*
 * Franja de logos de clientes.
 * Los logos se desplazan en monocromo y cada uno pasa a color de forma gradual a medida que
 * se acerca al centro de la página (y vuelve a monocromo al alejarse).
 * En modo oscuro, los logos negros o azul marino se encienden en blanco pleno (así los usan esas
 * marcas sobre fondo oscuro) y el resto en su color, apenas aclarado para leerse sobre el negro.
 */

const BASE = import.meta.env.BASE_URL;

interface Logo {
  file: string;
  name: string;
  /** Proporción ancho / alto del logo (de su viewBox). */
  aspect: number;
  /** Ajuste de tamaño para logos con letra fina o mucho aire. */
  scale?: number;
  /** Logos con fondo propio (Ceva): en monocromo se pasan a grises en vez de a silueta blanca. */
  gray?: boolean;
  /** Logos negros o azul marino: en modo oscuro se encienden en blanco. */
  dark?: boolean;
}

// Clúster usa el SVG en color: es el logo correcto ("Clúster Industrial de Córdoba"); el PNG y la versión blanca son otro.
const LOGOS: Logo[] = [
  { file: 'astrazeneca', name: 'AstraZeneca', aspect: 4.0 },
  { file: 'kia', name: 'Kia', aspect: 4.25, dark: true },
  { file: 'ceva', name: 'Ceva Salud Animal', aspect: 1.03, gray: true },
  { file: 'philips', name: 'Philips', aspect: 5.46 },
  { file: 'cordoba-cluster', name: 'Clúster Industrial de Córdoba', aspect: 3.8, scale: 1.4 },
  { file: 'bancor', name: 'Bancor', aspect: 3.96 },
  { file: 'aaoc', name: 'Asociación Argentina de Oncología Clínica', aspect: 2.71, scale: 1.1 },
  { file: 'hyundai', name: 'Hyundai', aspect: 7.78, dark: true },
  { file: 'tecnoimagen', name: 'Tecnoimagen', aspect: 11.7 },
  { file: 'csh', name: 'CSH Centro de Servicios Hospitalarios', aspect: 2.43, scale: 1.12 },
  { file: 'geotab', name: 'Geotab', aspect: 7.75, dark: true },
  { file: 'ola', name: 'OLA Mayorista de Turismo', aspect: 2.6 },
  { file: 'byd', name: 'BYD', aspect: 5.18 },
  { file: 'dayco', name: 'Dayco', aspect: 7.5 },
  { file: 'ecogas', name: 'Ecogas', aspect: 3.39 },
  { file: 'vairo', name: 'Vairo', aspect: 4.96, dark: true },
  { file: 'tecme', name: 'Tecme', aspect: 3.81 },
  { file: 'autocity', name: 'Autocity', aspect: 3.81, dark: true },
  { file: 'volta', name: 'Volta', aspect: 7.73, dark: true },
];

// Todos los logos con el mismo "peso visual": misma área aproximada, con topes de alto y ancho
const AREA = 3400;
const sizeOf = (aspect: number, scale = 1) => {
  let w = Math.sqrt(AREA * aspect) * scale;
  let h = w / aspect;
  if (h > 52) {
    h = 52;
    w = h * aspect;
  }
  if (w > 190) {
    w = 190;
    h = w / aspect;
  }
  return { w: Math.round(w), h: Math.round(h) };
};

const GAP = 72; // separación entre logos
const SPEED = 42; // px por segundo
const REACH = 230; // distancia al centro (px) en la que el logo va tomando color
const BAND = 110; // alto de la franja

const monoClass = (logo: Logo) =>
  logo.gray
    ? 'opacity-50 grayscale dark:opacity-45'
    : // gris en modo claro, blanco atenuado en modo oscuro
      'opacity-50 grayscale dark:opacity-40 dark:[filter:brightness(0)_invert(1)]';

const colorClass = (logo: Logo) =>
  logo.dark ? 'dark:[filter:brightness(0)_invert(1)]' : 'dark:[filter:brightness(1.45)_saturate(1.1)]';

const Clients: React.FC = () => {
  const section = useRef<HTMLElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const inView = useInView(section, { margin: '100px 0px' });
  const offset = useRef(0);

  useEffect(() => {
    if (!inView) return;
    const items: HTMLElement[] = track.current ? Array.from(track.current.querySelectorAll<HTMLElement>('[data-logo]')) : [];
    const mono = items.map((el) => el.querySelector<HTMLElement>('[data-mono]'));
    const color = items.map((el) => el.querySelector<HTMLElement>('[data-color]'));
    let centers = items.map((el) => el.offsetLeft + el.offsetWidth / 2);
    const measure = () => {
      centers = items.map((el) => el.offsetLeft + el.offsetWidth / 2);
    };
    window.addEventListener('resize', measure);

    let raf = 0;
    let last = 0;
    const step = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 0;
      last = now;
      const loop = (track.current?.scrollWidth ?? 0) / 2; // ancho de una copia
      if (loop > 0 && track.current && band.current) {
        offset.current = (offset.current + SPEED * dt) % loop;
        track.current.style.transform = `translate3d(${-offset.current}px,0,0)`;
        const middle = band.current.clientWidth / 2;
        for (let i = 0; i < items.length; i++) {
          const d = Math.abs(centers[i] - offset.current - middle);
          const t = Math.max(0, 1 - d / REACH);
          const a = t * t * (3 - 2 * t); // suave al entrar y al salir
          const c = color[i];
          const m = mono[i];
          if (c) c.style.opacity = a.toFixed(3);
          if (m) m.style.opacity = (1 - a).toFixed(3);
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
    };
  }, [inView]);

  return (
    <section ref={section} id="clientes" aria-label="Marcas con las que trabajamos" className="bg-white py-16 transition-colors duration-300 dark:bg-brand-dark md:py-20">
      <div className="container mx-auto mb-8 px-6">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-orange">
          <svg width="10" height="10" viewBox="0 0 20 20" aria-hidden>
            <path d="M20 10L0 20V0L20 10Z" fill="currentColor" />
          </svg>
          Marcas con las que trabajamos
        </p>
      </div>

      <div
        ref={band}
        className="relative w-full overflow-hidden"
        style={{
          height: BAND,
          // los logos aparecen y se van con un fundido en los bordes
          maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
        }}
      >
        <div ref={track} className="absolute left-0 top-0 flex h-full items-center will-change-transform">
          {[0, 1].map((copy) =>
            LOGOS.map((logo) => {
              const { w, h } = sizeOf(logo.aspect, logo.scale);
              const src = `${BASE}assets/images/clientes/${logo.file}.svg`;
              return (
                <span
                  key={`${copy}-${logo.file}`}
                  data-logo=""
                  className="relative flex flex-shrink-0 items-center justify-center"
                  style={{ width: w, height: h, marginRight: GAP }}
                >
                  <span data-mono="" className="absolute inset-0">
                    <img src={src} alt="" aria-hidden draggable={false} width={w} height={h} className={`block h-full w-full select-none ${monoClass(logo)}`} />
                  </span>
                  <span data-color="" className="absolute inset-0" style={{ opacity: 0 }}>
                    <img
                      src={src}
                      alt={copy === 0 ? logo.name : ''}
                      aria-hidden={copy !== 0 || undefined}
                      draggable={false}
                      width={w}
                      height={h}
                      className={`block h-full w-full select-none ${colorClass(logo)}`}
                    />
                  </span>
                </span>
              );
            }),
          )}
        </div>
      </div>
    </section>
  );
};

export default Clients;
