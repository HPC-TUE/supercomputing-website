/**
 * Picks how much 3D a visitor's device should get, without loading the 3D library.
 * high: full detail. mid: phones and modest laptops. low: slow data or weak hardware, where 3D waits for a tap.
 * `?quality=low|mid|high` overrides it for testing.
 */
export type Tier = 'low' | 'mid' | 'high';
export type Quality = { tier: Tier; auto: boolean; maxRatio: number; dieRes: number; panelRes: number };

const profiles: Record<Tier, Quality> = {
  high: { tier: 'high', auto: true, maxRatio: 2.5, dieRes: 2048, panelRes: 1024 },
  mid: { tier: 'mid', auto: true, maxRatio: 2, dieRes: 1024, panelRes: 768 },
  low: { tier: 'low', auto: false, maxRatio: 1.5, dieRes: 768, panelRes: 512 },
};

function softwareGpu() {
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    if (!gl) return true;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch { return true; }
}

let cached: Quality | undefined;
export function quality(): Quality {
  if (cached) return cached;
  const forced = new URLSearchParams(location.search).get('quality') as Tier | null;
  if (forced && profiles[forced]) return (cached = profiles[forced]);
  const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
  const slowData = nav.connection?.saveData || /(^|-)(2g|3g)$/.test(nav.connection?.effectiveType ?? '') || matchMedia('(prefers-reduced-data: reduce)').matches;
  const memory = nav.deviceMemory ?? 8, cores = nav.hardwareConcurrency ?? 8;
  const tier: Tier = slowData || memory <= 2 || cores <= 2 || softwareGpu() ? 'low'
    : memory <= 4 || cores <= 4 || matchMedia('(pointer: coarse)').matches ? 'mid' : 'high';
  return (cached = profiles[tier]);
}

/** Lowers render resolution while frames run slow, so a struggling device stays smooth. It never raises it again, to avoid visible flicker in sharpness. */
export function adaptiveRatio(renderer: { setPixelRatio(r: number): void; setSize(w: number, h: number, s: boolean): void; getPixelRatio(): number; domElement: HTMLCanvasElement }) {
  let sum = 0, n = 0;
  return (dt: number) => {
    if (dt <= 0 || dt >= 0.05) return; // skip gaps from tab switches and restarts
    sum += dt; n++;
    if (n < 40) return;
    const avg = sum / n; sum = n = 0;
    const r = renderer.getPixelRatio();
    if (avg > 1 / 40 && r > 1) {
      const c = renderer.domElement;
      renderer.setPixelRatio(Math.max(1, r * 0.75));
      renderer.setSize(c.clientWidth, c.clientHeight, false);
    }
  };
}
