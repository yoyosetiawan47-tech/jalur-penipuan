import React from 'react';
import {useCurrentFrame, interpolate, Easing, random} from 'remotion';
import {C} from './theme';

const W = 360, H = 480;
const Grid: React.FC<{o?: number}> = ({o = 0.07}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
    {Array.from({length: 13}).map((_, i) => <line key={'v' + i} x1={i * 30} y1={0} x2={i * 30} y2={H} stroke={C.teal} strokeOpacity={o} />)}
    {Array.from({length: 17}).map((_, i) => <line key={'h' + i} x1={0} y1={i * 30} x2={W} y2={i * 30} stroke={C.teal} strokeOpacity={o} />)}
  </svg>
);

export const Night: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(#02020E, #0A1230 55%, #02020E)`}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 70}).map((_, i) => (
          <circle key={i} cx={random('sx' + i) * W} cy={random('sy' + i) * 230} r={0.5 + random('sr' + i) * 1}
            fill="#fff" opacity={0.25 + 0.55 * Math.abs(Math.sin((f + i * 9) / 40))} />
        ))}
        {Array.from({length: 11}).map((_, i) => {
          const x = i * 34 + 6, h = 18 + random('b' + i) * 26;
          return (<g key={i}><rect x={x} y={250 - h} width={24} height={h} fill="#14101c" />
            {Array.from({length: 3}).map((__, k) => (
              <rect key={k} x={x + 4 + k * 7} y={250 - h + 6} width={4} height={4} fill="#F2AE02" opacity={random('w' + i + k) > 0.45 ? 0.9 : 0.1} />))}</g>);
        })}
        <polygon points={`${60 + f * 0.8},0 ${40 + f * 0.8},250 ${110 + f * 0.8},250`} fill="#cfe8ff" opacity={0.07} />
      </svg>
    </div>
  );
};

export const Phone: React.FC = () => {
  const f = useCurrentFrame();
  const pop = interpolate(f, [18, 30], [0, 1], {easing: Easing.out(Easing.back(1.6)), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 38%, #0E1B33, ${C.night} 70%)`}}>
      <Grid o={0.05} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <rect x={110} y={40} width={140} height={250} rx={18} fill="#070b16" stroke={C.teal} strokeOpacity={0.6} strokeWidth={1.5} />
        <rect x={118} y={54} width={124} height={222} rx={10} fill="#0B1424" />
        <g transform={`translate(180 120) scale(${pop}) translate(-180 -120)`} opacity={pop}>
          <rect x={124} y={100} width={112} height={40} rx={6} fill={C.card} />
          <rect x={130} y={108} width={46} height={5} rx={2} fill={C.alert} />
          <rect x={130} y={119} width={96} height={4} rx={2} fill="#7b8696" />
          <rect x={130} y={127} width={70} height={4} rx={2} fill="#7b8696" />
        </g>
        <circle cx={180} cy={78} r={Math.max(0, 6 + 4 * Math.sin(f / 6))} fill={C.teal} opacity={0.5} />
      </svg>
    </div>
  );
};

export const Board: React.FC = () => {
  const f = useCurrentFrame();
  const pts = [[70, 90], [180, 60], [285, 100], [105, 190], [250, 200], [180, 130]];
  const links: [number, number][] = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [3, 0]];
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#2a1d12, #3a281a 50%, #1b130c)'}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {links.map(([a, b], i) => {
          const p = interpolate(f, [8 + i * 8, 28 + i * 8], [0, 1], {easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[a][0] + (pts[b][0] - pts[a][0]) * p} y2={pts[a][1] + (pts[b][1] - pts[a][1]) * p} stroke={C.alert} strokeWidth={1.2} opacity={0.85} />;
        })}
        {pts.map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 26} y={y - 20} width={52} height={40} fill={i === 5 ? C.card : '#d9d2c3'} opacity={0.92} transform={`rotate(${(random('r' + i) - 0.5) * 8} ${x} ${y})`} />
            <rect x={x - 18} y={y - 10} width={i === 5 ? 36 : 30} height={4} fill="#555" opacity={0.6} />
            <rect x={x - 18} y={y - 2} width={24} height={3} fill="#777" opacity={0.5} />
            <circle cx={x} cy={y - 20} r={3} fill={C.alert} />
          </g>
        ))}
      </svg>
    </div>
  );
};

export const Network: React.FC = () => {
  const f = useCurrentFrame();
  const nodes = [[60, 70], [150, 140], [260, 90], [200, 220], [90, 250], [300, 230]];
  return (
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 40% 40%, #0B2A24, ${C.night} 75%)`}}>
      <Grid />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {nodes.slice(1).map((n, i) => {
          const a = nodes[i]; const p = interpolate(f, [10 + i * 14, 40 + i * 14], [0, 1], {easing: Easing.out(Easing.quad), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return <line key={i} x1={a[0]} y1={a[1]} x2={a[0] + (n[0] - a[0]) * p} y2={a[1] + (n[1] - a[1]) * p} stroke="#F2E08A" strokeWidth={1.5} strokeDasharray="4 4" />;
        })}
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + (i === 0 ? 2 : 0)} fill={C.teal} opacity={interpolate(f, [i * 14, i * 14 + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />)}
      </svg>
    </div>
  );
};

export const Flow: React.FC = () => {
  const f = useCurrentFrame();
  const src: [number, number] = [180, 60];
  const mid: [number, number][] = [[110, 150], [250, 150]];
  const end: [number, number][] = [[60, 250], [140, 250], [220, 250], [300, 250]];
  const edges: [[number, number], [number, number]][] = [[src, mid[0]], [src, mid[1]], [mid[0], end[0]], [mid[0], end[1]], [mid[1], end[2]], [mid[1], end[3]]];
  return (
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 30%, #0E1B33, ${C.night} 75%)`}}>
      <Grid o={0.05} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {edges.map(([a, b], i) => {
          const tt = ((f * 2.2 + i * 17) % 60) / 60;
          return (<g key={i}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.teal} strokeOpacity={0.35} />
            <circle cx={a[0] + (b[0] - a[0]) * tt} cy={a[1] + (b[1] - a[1]) * tt} r={3} fill="#F2E08A" /></g>);
        })}
        {[src, ...mid, ...end].map(([x, y], i) => <rect key={i} x={x - 9} y={y - 7} width={18} height={14} rx={3} fill="#0E1626" stroke={C.teal} />)}
      </svg>
    </div>
  );
};

export const Backgrounds: Record<string, React.FC> = {night: Night, phone: Phone, board: Board, network: Network, flow: Flow, grid: () => <div style={{position: 'absolute', inset: 0, background: C.night}}><Grid /></div>};
