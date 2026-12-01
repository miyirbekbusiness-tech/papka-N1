import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {MapView, camFor} from './components/MapView';
import {C} from './theme';
import {MONT, ensureFonts} from './fonts';
ensureFonts();

const line = (size: number, color: string): React.CSSProperties => ({
  fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 0.95, color, textAlign: 'center', textTransform: 'uppercase',
  WebkitTextStroke: '26px #FFFFFF', paintOrder: 'stroke fill', letterSpacing: -2,
  filter: 'drop-shadow(0 12px 14px rgba(0,0,0,0.75))',
});

// WWII-style: gritty B/W photo-like background (procedural, tools/war_bg.py), faint map, big outlined title.
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Img src={staticFile('war_bg.png')} style={{position: 'absolute', inset: 0, width: 1920, height: 1080}} />
    <div style={{position: 'absolute', inset: 0, opacity: 0.10, mixBlendMode: 'screen', filter: 'grayscale(1) contrast(1.3) blur(1px)'}}>
      <MapView cam={{...camFor(null), s: 1.55, y: 470}} sea="rgba(0,0,0,0)" base="#9a9a9a" fills={{UZB: '#ffffff'}} />
    </div>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.5) 100%)'}} />
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 4, flexDirection: 'column', paddingBottom: 40}}>
      <div style={line(235, C.ink)}>Agar SSSR</div>
      <div style={line(310, C.sariq)}>qaytsa?</div>
    </AbsoluteFill>
  </AbsoluteFill>
);
