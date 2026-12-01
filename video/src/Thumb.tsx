import React from 'react';
import {AbsoluteFill} from 'remotion';
import {MapView, camFor} from './components/MapView';
import {C} from './theme';
import {MONT, ensureFonts} from './fonts';
ensureFonts();

const line = (size: number, color: string): React.CSSProperties => ({
  fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 0.95, color, textAlign: 'center', textTransform: 'uppercase',
  WebkitTextStroke: '26px #FFFFFF', paintOrder: 'stroke fill', letterSpacing: -2,
  filter: 'drop-shadow(0 10px 0 rgba(26,26,26,0.55))',
});

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.tun}}>
    <MapView cam={{...camFor(null), s: 1.55, y: 500}} sea="#2A2350" base="#D7263D" fills={{UZB: C.yashil}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(26,26,26,0.15) 0%, rgba(26,26,26,0.62) 100%)'}} />
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 6, flexDirection: 'column'}}>
      <div style={line(250, C.ink)}>Agar SSSR</div>
      <div style={line(330, C.sariq)}>qaytsa?</div>
    </AbsoluteFill>
  </AbsoluteFill>
);
