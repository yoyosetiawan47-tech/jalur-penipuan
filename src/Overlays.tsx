import React from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import {C, F, D, fmt} from './theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const useIn = (delay: number, len = 7) => {
  const f = useCurrentFrame();
  return interpolate(f - D - delay, [0, len], [0, 1], {easing: Easing.out(Easing.cubic), ...clamp});
};
const glitch = (delay: number) => {
  const f = useCurrentFrame() - D - delay;
  return f >= 0 && f <= 2 ? (f % 2 ? 5 : -5) : 0;
};

export const Tag: React.FC<{text: string}> = ({text}) => {
  const p = useIn(0, 5);
  return <div style={{position: 'absolute', left: 14, top: 46, opacity: p, borderLeft: `2px solid ${C.teal}`, padding: '2px 5px', background: 'rgba(14,22,38,.85)', font: `700 5.5px ${F.mono}`, letterSpacing: '.1em', color: C.white}}>{text.toUpperCase()}</div>;
};
export const Credit: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', right: 10, top: 14, maxWidth: 170, textAlign: 'right', font: `700 5px ${F.mono}`, color: 'rgba(255,255,255,.75)', letterSpacing: '.04em'}}>{text}</div>
);
export const Source: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 20, bottom: 31, right: 20, font: `700 5px ${F.mono}`, color: 'rgba(255,255,255,.6)', letterSpacing: '.04em'}}>{text}</div>
);

export const LowerThird: React.FC<{tag: string; title: string; sub?: string; tone?: 'dark' | 'light'; bottom?: number}> = ({tag, title, sub, tone = 'dark', bottom = 85}) => {
  const p = useIn(0, 7); const g = glitch(0); const dark = tone === 'dark';
  const col = dark ? C.teal : C.alert;
  return (
    <div style={{position: 'absolute', left: 15, right: 15, bottom, opacity: p, transform: `translate(${g}px, ${(1 - p) * 15}px)`, background: dark ? 'rgba(14,22,38,.93)' : C.card, padding: '7px 11px 8px', borderTop: `1px solid ${col}`, boxShadow: '0 2px 10px rgba(0,0,0,.35)'}}>
      <div style={{font: `700 5.5px ${F.mono}`, letterSpacing: '.09em', color: col}}>{tag.toUpperCase()}</div>
      <div style={{font: `800 18px ${F.cond}`, textTransform: 'uppercase', lineHeight: 1.05, color: dark ? C.white : C.ink, marginTop: 2}}>{title}</div>
      {sub && <div style={{font: `500 8px ${F.sans}`, color: dark ? C.muted : '#4A5568', marginTop: 2}}>{sub}</div>}
      <div style={{position: 'absolute', right: -1, bottom: -1, width: 7, height: 7, borderRight: `1.5px solid ${col}`, borderBottom: `1.5px solid ${col}`}} />
    </div>
  );
};

export const Hero: React.FC<{label: string; value: number; unit?: string; right?: boolean}> = ({label, value, unit, right}) => {
  const f = useCurrentFrame(); const p = useIn(0, 8);
  const v = interpolate(f - D - 2, [0, 30], [0, value], {easing: Easing.out(Easing.cubic), ...clamp});
  const big = value >= 100000;
  return (
    <div style={{position: 'absolute', left: 20, top: right ? 288 : 270, opacity: p, filter: `blur(${(1 - p) * 4}px)`}}>
      <div style={{font: `700 5.5px ${F.mono}`, letterSpacing: '.1em', color: C.white}}>{label.toUpperCase()}</div>
      <div style={{font: `800 ${right ? 38 : big ? 50 : 58}px ${F.cond}`, color: C.teal, lineHeight: 1, textShadow: '0 0 12px rgba(46,230,214,.55)'}}>
        {fmt(v)}{unit && <span style={{fontSize: right ? 16 : 22, color: C.teal}}> {unit}</span>}
      </div>
    </div>
  );
};

export const Caption: React.FC<{kicker?: string; text: string}> = ({kicker, text}) => {
  const p = useIn(0, 8); const parts = text.split(/\[\[(.*?)\]\]/);
  return (
    <div style={{position: 'absolute', left: 16, right: 16, top: 268, opacity: p, transform: `translateY(${(1 - p) * 10}px)`}}>
      {kicker && <div style={{font: `700 5.5px ${F.mono}`, letterSpacing: '.1em', color: C.white, background: 'rgba(14,22,38,.85)', display: 'inline-block', padding: '2px 5px', borderLeft: `2px solid ${C.teal}`, marginBottom: 5}}>{kicker.toUpperCase()}</div>}
      <div style={{font: `800 25px ${F.cond}`, textTransform: 'uppercase', lineHeight: 1.05, color: C.white}}>
        {parts.map((s, i) => <span key={i} style={{color: i % 2 ? C.teal : C.white}}>{s}</span>)}
      </div>
    </div>
  );
};

export const Cards: React.FC<{cards: {tag: string; value: string; tone?: 'dark' | 'light'}[]}> = ({cards}) => (
  <div style={{position: 'absolute', left: 160, right: 25, top: 288}}>
    {cards.map((c, i) => <StatCard key={i} {...c} delay={i * 3} />)}
  </div>
);
const StatCard: React.FC<{tag: string; value: string; tone?: 'dark' | 'light'; delay: number}> = ({tag, value, tone = 'dark', delay}) => {
  const p = useIn(delay, 7); const dark = tone === 'dark'; const col = dark ? C.teal : C.alert;
  return (
    <div style={{opacity: p, transform: `translateY(${(1 - p) * 10}px)`, background: dark ? 'rgba(14,22,38,.93)' : C.card, borderTop: `1px solid ${col}`, padding: '5px 9px 6px', marginBottom: 7, position: 'relative'}}>
      <div style={{font: `700 5px ${F.mono}`, letterSpacing: '.09em', color: col}}>{tag.toUpperCase()}</div>
      <div style={{font: `800 18px ${F.cond}`, color: dark ? C.white : C.ink}}>{value}</div>
      <div style={{position: 'absolute', right: -1, bottom: -1, width: 6, height: 6, borderRight: `1.5px solid ${col}`, borderBottom: `1.5px solid ${col}`}} />
    </div>
  );
};

export const List: React.FC<{items: {tag: string; title: string}[]}> = ({items}) => (
  <div style={{position: 'absolute', left: 15, right: 15, top: 292}}>
    {items.map((it, i) => {
      const p = useIn(i * 5, 7);
      return (
        <div key={i} style={{opacity: p, transform: `translateX(${(1 - p) * -14}px)`, background: 'rgba(14,22,38,.93)', borderLeft: `2px solid ${i === items.length - 1 ? C.alert : C.teal}`, padding: '5px 9px', marginBottom: 6}}>
          <div style={{font: `700 5px ${F.mono}`, letterSpacing: '.09em', color: i === items.length - 1 ? C.alert : C.teal}}>{it.tag.toUpperCase()}</div>
          <div style={{font: `800 13px ${F.cond}`, textTransform: 'uppercase', color: C.white}}>{it.title}</div>
        </div>
      );
    })}
  </div>
);

export const Bar: React.FC<{label: string; fill: number}> = ({label, fill}) => {
  const f = useCurrentFrame();
  const w = interpolate(f - D - 4, [0, 18], [0, fill], {easing: Easing.out(Easing.quad), ...clamp});
  const p = useIn(0, 5);
  return (
    <div style={{position: 'absolute', left: 20, right: 20, top: 392, height: 12, opacity: p, display: 'flex', alignItems: 'center'}}>
      <div style={{font: `700 5.5px ${F.mono}`, letterSpacing: '.09em', color: C.teal, background: 'rgba(14,22,38,.95)', padding: '3px 6px', borderRight: `2px solid ${C.teal}`, height: 12, boxSizing: 'border-box'}}>{label.toUpperCase()}</div>
      <div style={{flex: 1, height: 9, marginLeft: 0, position: 'relative'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${w * 100}%`, background: `linear-gradient(90deg, #1f8f86, ${C.teal})`, boxShadow: `0 0 10px ${C.teal}`}} />
      </div>
    </div>
  );
};

export const Intro: React.FC<{headline: string; sub: string; hl?: string}> = ({headline, sub, hl}) => {
  const subParts = hl ? sub.split(hl) : [sub];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, top: 297, background: '#fff'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: -3, height: 3, background: `linear-gradient(90deg, ${C.stripeA}, ${C.stripeB}, ${C.alert})`}} />
      <div style={{position: 'absolute', left: 16, right: 16, top: 22, font: `800 21px ${F.sans}`, lineHeight: 1.12, color: C.introBlue, textTransform: 'uppercase'}}>{headline}</div>
      <div style={{position: 'absolute', left: 16, right: 16, top: 96, font: `500 11px ${F.sans}`, lineHeight: 1.3, color: '#111'}}>
        {subParts.map((s, i) => <React.Fragment key={i}>{s}{i < subParts.length - 1 && <span style={{color: C.alert, fontWeight: 700}}>{hl}</span>}</React.Fragment>)}
      </div>
    </div>
  );
};
