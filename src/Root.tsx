import React from 'react';
import {Composition, Sequence} from 'remotion';
import cfg from '../scenes.json';
import timeline from './timeline.json';
import {Scene} from './Scene';
import {FontGate} from './Fonts';
import './theme';

const Video: React.FC = () => (
  <FontGate>
    {(cfg as any).scenes.map((s: any, i: number) => {
      const t = (timeline as any).scenes[i];
      return (
        <Sequence key={s.id} from={t.from} durationInFrames={t.frames}>
          <Scene s={s} brand={(cfg as any).brand} frames={t.frames} hasAudio={t.hasAudio} />
        </Sequence>
      );
    })}
  </FontGate>
);

export const Root: React.FC = () => (
  <Composition id="Explainer" component={Video} width={1080} height={1440} fps={(timeline as any).fps} durationInFrames={Math.max(30, (timeline as any).total)} />
);
