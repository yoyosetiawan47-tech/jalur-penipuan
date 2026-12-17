import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {Backgrounds} from './Backgrounds';
import {useCamera} from './camera';
import {C, F} from './theme';
import {Bar, Caption, Cards, Credit, Hero, Intro, List, LowerThird, Source, Tag} from './Overlays';

export const Scene: React.FC<{s: any; brand: any; frames: number; hasAudio: boolean}> = ({s, brand, frames, hasAudio}) => {
  const Bg = Backgrounds[s.bg] ?? Backgrounds.grid;
  const cam = useCamera(s.camera, frames);
  const intro = !!s.intro;
  return (
    <AbsoluteFill style={{background: C.night}}>
      <div style={{width: 360, height: 480, transform: 'scale(3)', transformOrigin: '0 0', position: 'relative', overflow: 'hidden', background: C.night}}>
        <div style={{position: 'absolute', inset: 0, transform: cam, transformOrigin: '50% 45%'}}><Bg /></div>
        {!intro && <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(2,2,14,.94) 0%, rgba(2,2,14,.55) 35%, transparent 70%)'}} />}
        {s.tag && <Tag text={s.tag} />}
        {s.credit && <Credit text={s.credit} />}
        {s.hero && <Hero {...s.hero} right={!!s.cards} />}
        {s.caption && <Caption {...s.caption} />}
        {s.cards && <Cards cards={s.cards} />}
        {s.list && <List items={s.list} />}
        {s.bar && <Bar {...s.bar} />}
        {s.lower && <LowerThird {...s.lower} />}
        {intro && <Intro {...s.intro} />}
        {s.source && <Source text={s.source} />}
        <div style={{position: 'absolute', left: 10, top: 12, width: 52, height: 26, borderRadius: 6, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 9px ${F.sans}`, color: C.introBlue}}>{brand.logoText}</div>
        <div style={{position: 'absolute', left: 20, bottom: 12, font: `700 8px ${F.sans}`, color: intro ? '#111' : '#fff'}}>@{brand.handle}</div>
      </div>
      {hasAudio && <Sequence from={6}><Audio src={staticFile(`audio/${s.audio}`)} /></Sequence>}
    </AbsoluteFill>
  );
};
