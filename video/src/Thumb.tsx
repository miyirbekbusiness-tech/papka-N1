import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from './theme';
import {MONT, ensureFonts} from './fonts';
ensureFonts();

const line = (size: number, color: string): React.CSSProperties => ({
  fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 0.92, color, textAlign: 'center', textTransform: 'uppercase',
  WebkitTextStroke: '24px #FFFFFF', paintOrder: 'stroke fill', letterSpacing: -2,
  filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.7))',
});

// WWII-style thumbnail: AI-made gritty soldier portrait (public/soldier_bg.png) + big outlined title at the top, centred.
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Img src={staticFile('soldier_bg.png')} style={{position: 'absolute', inset: 0, width: 1920, height: 1080}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 45%)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)'}} />
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', flexDirection: 'column', paddingTop: 34, gap: 0}}>
      <div style={line(190, C.ink)}>Agar SSSR</div>
      <div style={line(250, C.sariq)}>qaytsa?</div>
    </AbsoluteFill>
  </AbsoluteFill>
);
