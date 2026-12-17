import * as React from 'react';
import * as k from '../iso/iso-kit';
import { useInView, useLoop } from '../iso/react/live';
import { scene } from './scene';
import { FigureCard } from './FigureCard';

/*
 * Fig. 4 — Tótem kiosco con pantalla táctil (1 = 1 cm).
 * Una pantalla vertical de 55" en un tótem de feria, con la app funcionando:
 * se toca una opción del menú (onda en el vidrio), la app pasa a la ficha del producto
 * y vuelve al menú. Es lo que hace Control X en "soluciones digitales interactivas":
 * desarrollo de apps para TV táctil tipo kiosco.
 *
 * Piezas (46 sólidos):
 *   piso       baldosas, adhesivo de piso con ▶, caja de piso con cable y terminales
 *   tótem      4 niveladores, base de chapa, cuerpo con juntas, tapa superior, puerta de servicio,
 *              rejilla de parlante, 3 ventilaciones, cámara, marco de pantalla, etiqueta grabada
 *   accesorios repisa con impresora de tickets (ranura) y lector NFC con su aro
 *   tablet     pie con base, caño, soporte y tablet de 12"
 *   app        pantalla (pieza encendida): barra superior, 6 opciones, barra inferior,
 *              ficha de producto con imagen, texto y botón; onda de toque
 */

const W = 560;
const H = 480;
const BODY: k.Plan = { x: 0, y: 0, w: 60, d: 36, r: 1.2 };
const FRONT = BODY.y + BODY.d; // cara frontal (y = 36), donde va la pantalla
const TOP = 190;
const SCR = { x0: 7, x1: 53, z0: 71, z1: 169 }; // área de la pantalla (55" vertical, aprox.)

const P = k.fitProjection(
  [...k.boxCorners({ x: -40, y: -30, w: 180, d: 150, r: 0 }, 0, 0), ...k.boxCorners(BODY, 0, TOP + 4)],
  W,
  H,
  { pad: 26 },
);

const S = scene(P);
const { box, cyl, seg, dots, line, outline, put, at } = S;

/* ---------- piso ---------- */
const FLOOR: k.Plan = { x: -40, y: -30, w: 180, d: 150, r: 0 };
const tiles: string[] = [];
for (let v = 0; v <= 180; v += 30) tiles.push(k.lineOnTop([FLOOR.x + v, FLOOR.y], [FLOOR.x + v, FLOOR.y + FLOOR.d], 0, P));
for (let v = 0; v <= 150; v += 30) tiles.push(k.lineOnTop([FLOOR.x, FLOOR.y + v], [FLOOR.x + FLOOR.w, FLOOR.y + v], 0, P));
put(0, [0, 0, 0], <>
  {S.solid(k.slabOf(FLOOR, -1, 1, P, 1), { tone: 'faint', crease: 'none' })}
  {line(tiles.join(''), 'faint')}
  {line(k.ring(30, 84, 18, 0, P, 44), 'lo')}
  {line(k.ring(30, 84, 13, 0, P, 44), 'faint')}
  {line(k.onTop([[25, 78], [25, 90], [36, 84]], 0, P, true), 'mid')}
</>);
// Caja de piso y cable de alimentación
put(0.5, [-24, 12, 0], <>
  {box({ x: -30, y: 6, w: 12, d: 12, r: 1 }, 0, 3, { tone: 'lo', bevel: 0.3 })}
</>);
put(0.6, [-12, 14, 1], <>
  {line(k.pathOf([at([-18, 12, 1.5]), at([-10, 12, 1.5]), at([-6, 14, 1.5])]), 'mid')}
  {dots([[-18, 12, 1.5], [-6, 14, 1.5]], 0.9, 'mid')}
</>);

/* ---------- tótem ---------- */
const BASE: k.Plan = { x: -6, y: -6, w: 72, d: 48, r: 2 };
put(1, [30, 18, 0], <>
  <path className="iso-halo" d={k.haloOf(BASE, 2, 6, P)} />
  {k.corners(BASE, 5)
    .sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P))
    .map(([x, y]) => <g key={`${x}-${y}`}>{cyl(x, y, 2.6, 0, 2, { tone: 'lo', steps: 16 })}</g>)}
  {box(BASE, 2, 6, { tone: 'lo', bevel: 0.6 })}
  {dots(k.corners(BASE, 5).map(([x, y]) => [x, y, 8] as k.Point3), 0.5, 'mid')}
</>);
const bodySeams = <>{line(k.sideSeam(BODY, 30, P, 3), 'faint')}{line(k.sideSeam(BODY, 180, P, 3), 'faint')}</>;
put(2, [30, 18, 8], box(BODY, 8, TOP - 8, { tone: 'mid', bevel: 0.6, inner: bodySeams }));

// Cara lateral (x = 60): puerta de servicio con cerradura, rejilla de parlante y ventilaciones
const SIDE = BODY.x + BODY.w;
const grille: k.Point3[] = [];
for (let y = 8; y <= 28; y += 2.5) for (let z = 150; z <= 166; z += 2.5) grille.push([SIDE, y, z]);
put(2.1, [SIDE, 18, 100], <>
  {outline([[SIDE, 6, 40], [SIDE, 30, 40], [SIDE, 30, 140], [SIDE, 6, 140]], 'lo')}
  {dots([[SIDE, 27, 92]], 0.7, 'mid')}
  {dots(grille, 0.45, 'lo')}
  {[14, 19, 24].map((z) => (
    <g key={z}>{outline([[SIDE, 8, z], [SIDE, 28, z], [SIDE, 28, z + 2], [SIDE, 8, z + 2]], 'faint')}</g>
  ))}
</>);

// Cara frontal: marco de pantalla, cámara y etiqueta grabada
put(2.2, [30, FRONT, 120], <>
  {outline([[SCR.x0 - 2.5, FRONT, SCR.z0 - 2.5], [SCR.x1 + 2.5, FRONT, SCR.z0 - 2.5], [SCR.x1 + 2.5, FRONT, SCR.z1 + 2.5], [SCR.x0 - 2.5, FRONT, SCR.z1 + 2.5]], 'mid')}
  {dots([[30, FRONT, 175.5]], 0.8, 'hi')}
  <text
    className="iso-face-text"
    data-tone="mid"
    transform={k.sideMatrix([30, FRONT], 20, P, 'left')}
    fontSize={4.2}
    textAnchor="middle"
    fontWeight={800}
    style={{ fontFamily: 'Manrope, sans-serif' }}
  >
    control X
  </text>
</>);
// Tapa superior
put(3, [30, 18, TOP], box({ x: -1, y: -1, w: 62, d: 38, r: 1.6 }, TOP, 4, { tone: 'hi', bevel: 0.6 }));

// Repisa con impresora de tickets y lector NFC
const SHELF: k.Plan = { x: 14, y: FRONT, w: 32, d: 10, r: 0.8 };
put(3.1, [30, FRONT + 5, 52], <>
  {box(SHELF, 50, 6, { tone: 'mid', bevel: 0.4 })}
  {outline([[19, FRONT + 10, 53.5], [33, FRONT + 10, 53.5], [33, FRONT + 10, 54.5], [19, FRONT + 10, 54.5]], 'lo')}
  {box({ x: 36, y: FRONT + 2, w: 8, d: 6, r: 0.6 }, 56, 1, { tone: 'lo', bevel: 0.2 })}
  {line(k.ring(40, FRONT + 5, 2, 57, P, 18), 'mid')}
</>);

/* ---------- tablet en pie ---------- */
put(4, [110, 50, 0], <>
  <path className="iso-halo" d={k.haloOf({ x: 96, y: 36, w: 28, d: 28, r: 14 }, 0, 2, P)} />
  {cyl(110, 50, 14, 0, 2, { tone: 'lo', steps: 40, bevel: 0.4 })}
  {cyl(110, 50, 1.8, 2, 96, { tone: 'mid', steps: 16 })}
  {line(k.sideArc(110, 50, 1.8, 60, P, 12), 'faint')}
  {box({ x: 106, y: 48, w: 8, d: 4, r: 0.6 }, 96, 5, { tone: 'lo', bevel: 0.3 })}
  {box({ x: 97, y: 51, w: 26, d: 1.6, r: 0.4 }, 98, 19, { tone: 'mid', steps: 1, bevel: 0.2 })}
  {outline([[99, 52.6, 100], [121, 52.6, 100], [121, 52.6, 115], [99, 52.6, 115]], 'lo')}
</>);

const ART = S.render();

/* ---------- la app en la pantalla (se mueve) ---------- */
const f = (x: number, z: number): k.Flat => at([x, FRONT + 0.1, z]);
const rectPath = (x0: number, x1: number, z0: number, z1: number) => k.pathOf([f(x0, z0), f(x1, z0), f(x1, z1), f(x0, z1)], true);
const SCREEN_PATH = rectPath(SCR.x0, SCR.x1, SCR.z0, SCR.z1);
const SW = SCR.x1 - SCR.x0;

// Menú: barra superior, 6 opciones en 2 × 3, barra inferior con "inicio"
const TILES: [number, number, number, number][] = [];
for (const [z0, z1] of [[136, 157], [112, 133], [88, 109]]) for (const [x0, x1] of [[9.5, 29], [31, 50.5]]) TILES.push([x0, x1, z0, z1]);
const tileCenter = (i: number): [number, number] => [(TILES[i][0] + TILES[i][1]) / 2, (TILES[i][2] + TILES[i][3]) / 2];
const BACK: [number, number] = [11.5, 164.5]; // flecha "volver" de la ficha
const BUY: [number, number] = [30, 80.5]; // botón de la ficha

const tilePaths = TILES.map(([x0, x1, z0, z1]) => rectPath(x0, x1, z0, z1));
const tileIcons = TILES.map(([x0, x1, z0, z1]) => {
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2 + 2;
  return rectPath(cx - 3.5, cx + 3.5, cz - 3.5, cz + 3.5);
});
const tileLabels = TILES.map(([x0, x1, z0]) => k.pathOf([f(x0 + 4, z0 + 4), f(x1 - 4, z0 + 4)]));

const MenuArt = (
  <g>
    <path d={rectPath(SCR.x0, SCR.x1, 160, SCR.z1)} fill="#ffffff" fillOpacity={0.08} />
    <path className="iso-line" data-tone="hi" data-free="" d={k.pathOf([f(11, 164.5), f(30, 164.5)])} />
    {tilePaths.map((d, i) => (
      <g key={i}>
        <path d={d} fill="#ffffff" fillOpacity={0.05} />
        <path className="iso-line" data-tone="mid" d={d} />
        <path className="iso-line" data-tone="lo" d={tileIcons[i]} />
        <path className="iso-line" data-tone="lo" data-free="" d={tileLabels[i]} />
      </g>
    ))}
    <path d={rectPath(SCR.x0, SCR.x1, SCR.z0, 83)} fill="#ffffff" fillOpacity={0.06} />
    <path className="iso-line" data-tone="mid" d={k.sideRing([30, FRONT + 0.1, 77], 2.2, 'y', P, 16)} />
  </g>
);

const DetailArt = (
  <g>
    <path d={rectPath(SCR.x0, SCR.x1, 160, SCR.z1)} fill="#ffffff" fillOpacity={0.08} />
    <path className="iso-line" data-tone="hi" d={k.pathOf([f(13.5, 166.5), f(11, 164.5), f(13.5, 162.5)])} />
    <path className="iso-line" data-tone="hi" data-free="" d={k.pathOf([f(17, 164.5), f(34, 164.5)])} />
    <path d={rectPath(9.5, 50.5, 116, 156)} fill="#ffffff" fillOpacity={0.12} />
    <path className="iso-line" data-tone="mid" d={rectPath(9.5, 50.5, 116, 156)} />
    <path className="iso-line" data-tone="lo" d={k.pathOf([f(9.5, 116), f(22, 134), f(31, 124), f(40, 140), f(50.5, 126)])} />
    {[[110, 46], [104, 40], [98, 44], [92, 32]].map(([z, w]) => (
      <path key={z} className="iso-line" data-tone="lo" data-free="" d={k.pathOf([f(9.5, z), f(9.5 + w * 0.9, z)])} />
    ))}
    <path d={rectPath(9.5, 50.5, 75, 86)} fill="#FF0000" fillOpacity={0.85} />
    <path className="iso-line" data-tone="hi" data-free="" d={k.pathOf([f(22, 80.5), f(38, 80.5)])} />
  </g>
);

/* ---------- vida: recorrido de toques ---------- */
// Pasos: tocar una opción → abrir la ficha → tocar el botón → volver al menú
type Phase = 'menu' | 'tapTile' | 'toDetail' | 'detail' | 'tapBuy' | 'tapBack' | 'toMenu';
const DURATION: Record<Phase, number> = { menu: 1.1, tapTile: 0.45, toDetail: 0.6, detail: 1.2, tapBuy: 0.6, tapBack: 0.45, toMenu: 0.6 };
const NEXT: Record<Phase, Phase> = { menu: 'tapTile', tapTile: 'toDetail', toDetail: 'detail', detail: 'tapBuy', tapBuy: 'tapBack', tapBack: 'toMenu', toMenu: 'menu' };
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const KioskFigure: React.FC = () => {
  const ref = React.useRef<HTMLDivElement>(null);
  const menu = React.useRef<SVGGElement>(null);
  const detail = React.useRef<SVGGElement>(null);
  const ripple = React.useRef<SVGPathElement>(null);
  const glow = React.useRef<SVGPathElement>(null);
  const inView = useInView(ref);
  const phase = React.useRef<Phase>('menu');
  const clock = React.useRef(0);
  const tile = React.useRef(0);
  const taps = React.useRef(0);
  const [readout, setReadout] = React.useState('App en reposo · menú');

  const say = (text: string) => setReadout((r) => (r === text ? r : text));

  const tick = (dt: number) => {
    clock.current += dt;
    if (clock.current >= DURATION[phase.current]) {
      clock.current = 0;
      const was = phase.current;
      phase.current = NEXT[was];
      if (was === 'toMenu') tile.current = (tile.current + 1) % TILES.length;
      if (phase.current === 'tapTile' || phase.current === 'tapBuy' || phase.current === 'tapBack') taps.current += 1;
    }
    const t = Math.min(1, clock.current / DURATION[phase.current]);
    const p = phase.current;

    // Desplazamiento entre pantallas (0 = menú, 1 = ficha)
    const slide = p === 'toDetail' ? ease(t) : p === 'toMenu' ? 1 - ease(t) : p === 'detail' || p === 'tapBuy' || p === 'tapBack' ? 1 : 0;
    menu.current?.setAttribute('transform', k.translateAlong(P, [-slide * SW, 0, 0]));
    detail.current?.setAttribute('transform', k.translateAlong(P, [(1 - slide) * SW, 0, 0]));

    // Onda de toque y opción resaltada
    const tapAt: [number, number] | null = p === 'tapTile' ? tileCenter(tile.current) : p === 'tapBuy' ? BUY : p === 'tapBack' ? BACK : null;
    if (tapAt && ripple.current) {
      const r = 1 + t * 7;
      ripple.current.setAttribute('d', k.sideRing([tapAt[0], FRONT + 0.2, tapAt[1]], r, 'y', P, 28));
      ripple.current.style.opacity = String(1 - t);
    } else if (ripple.current) ripple.current.style.opacity = '0';
    if (glow.current) {
      const lit = p === 'tapTile' || p === 'toDetail';
      glow.current.setAttribute('d', tilePaths[tile.current]);
      glow.current.style.opacity = lit ? String(p === 'tapTile' ? Math.min(1, t * 3) * 0.85 : 0.85 * (1 - t)) : '0';
    }

    const n = tile.current + 1;
    say(
      p === 'menu' ? `Menú · 6 opciones · ${taps.current} toques`
      : p === 'tapTile' || p === 'toDetail' ? `Toque en opción ${n}`
      : p === 'tapBuy' ? `Producto ${n} · consulta enviada`
      : p === 'tapBack' || p === 'toMenu' ? 'Volviendo al menú'
      : `Ficha del producto ${n}`,
    );
    return true;
  };
  useLoop(tick, inView);

  // Clic: adelanta el recorrido al próximo toque
  const advance = () => {
    const order: Phase[] = ['menu', 'tapTile', 'toDetail', 'detail', 'tapBuy', 'tapBack', 'toMenu'];
    const i = order.indexOf(phase.current);
    const next = order.slice(i + 1).find((q) => q === 'tapTile' || q === 'tapBuy' || q === 'tapBack') ?? 'tapTile';
    if (next === 'tapTile' && phase.current !== 'menu') tile.current = (tile.current + 1) % TILES.length;
    phase.current = next;
    clock.current = 0;
    taps.current += 1;
  };

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label="Tocar la pantalla del kiosco"
      onClick={advance}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          advance();
        }
      }}
      className="cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
    >
      <FigureCard
        fig="Fig. 4"
        title="Kiosco táctil interactivo"
        hint="Clic: tocar la pantalla"
        readout={readout}
        label="Tótem kiosco con pantalla táctil vertical en una feria, con una app que muestra un menú de seis opciones; al tocar una se abre la ficha del producto. Al lado, una tablet en pie."
        width={W}
        height={H}
        keys={[{ mark: 'lit', label: 'Pantalla táctil' }, { mark: 'raised', label: 'Tótem y accesorios' }, { mark: 'red', label: 'Toques en la app' }]}
      >
        {ART}
        <defs>
          <clipPath id="kiosk-screen">
            <path d={SCREEN_PATH} />
          </clipPath>
        </defs>
        {/* Pantalla encendida con la app; todo lo que se desliza queda recortado al vidrio */}
        <g className="iso-solid" data-lit="">
          <path className="iso-fill" d={SCREEN_PATH} />
          <g clipPath="url(#kiosk-screen)">
            <g ref={menu}>{MenuArt}</g>
            <g ref={detail} transform={k.translateAlong(P, [SW, 0, 0])}>
              {DetailArt}
            </g>
            <path ref={glow} d={tilePaths[0]} fill="#FF0000" style={{ opacity: 0 }} />
            <path ref={ripple} className="iso-line" data-tone="hi" d="" style={{ opacity: 0, strokeWidth: 1.2 }} />
          </g>
          <path className="iso-line iso-edge" data-tone="hi" d={SCREEN_PATH} />
        </g>
      </FigureCard>
    </div>
  );
};

export default KioskFigure;
