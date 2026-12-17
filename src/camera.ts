import {interpolate, Easing, useCurrentFrame} from 'remotion';
export type Cam = {zoom?: [number, number]; panX?: [number, number]; panY?: [number, number]};
export const useCamera = (cam: Cam | undefined, dur: number) => {
  const f = useCurrentFrame();
  const e = Easing.inOut(Easing.cubic);
  const t = (r: [number, number] = [0, 0], base = 0) =>
    interpolate(f, [0, dur], [r[0], r[1]], {easing: e, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) + base;
  const z = cam?.zoom ?? [1, 1.1];
  return `translate(${t(cam?.panX)}px, ${t(cam?.panY)}px) scale(${t(z)})`;
};
