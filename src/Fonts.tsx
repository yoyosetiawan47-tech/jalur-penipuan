import React, {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
export const FontGate: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load('800 56px "Barlow Condensed"'), document.fonts.load('700 20px "Barlow Condensed"'),
      document.fonts.load('800 20px "Plus Jakarta Sans"'), document.fonts.load('500 10px "Plus Jakarta Sans"'),
      document.fonts.load('700 10px "Plus Jakarta Sans"'), document.fonts.load('700 8px "Space Mono"'),
    ]).catch(() => null).finally(() => continueRender(h));
  }, [h]);
  return <>{children}</>;
};
