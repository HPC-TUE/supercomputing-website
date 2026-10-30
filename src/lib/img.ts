import manifest from '../data/generated/images.json';
type Opt = { src: string; width?: number; height?: number; thumb?: string };
/** Optimized WebP version of a public image, with intrinsic size to prevent layout shift. */
export const opt = (src?: string): Opt | undefined => (src ? (manifest as Record<string, Opt>)[src] ?? { src } : undefined);
