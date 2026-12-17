import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/space-mono/700.css';

export const C = {
  teal: '#2EE6D6', panel: '#0E1626', card: '#E4E8EC', white: '#FFFFFF', night: '#02020E',
  ink: '#0A1020', alert: '#E5384B', muted: '#8C95A3', introBlue: '#1230B0',
  stripeA: '#362AB6', stripeB: '#5622AA',
};
export const F = {
  cond: '"Barlow Condensed", sans-serif',
  sans: '"Plus Jakarta Sans", sans-serif',
  mono: '"Space Mono", monospace',
};
export const D = 9; // jeda teks setelah cut (frame)
export const fmt = (n: number) => Math.round(n).toLocaleString('id-ID');
