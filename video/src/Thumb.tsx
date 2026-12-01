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

const rays = Array.from({length: 24}).map((_, i) => {
  const a0 = (i * 15 - 90) * (Math.PI / 180), a1 = ((i + 1) * 15 - 90) * (Math.PI / 180), R = 2400;
  return i % 2 === 0 ? `M960 540 L${960 + R * Math.cos(a0)} ${540 + R * Math.sin(a0)} L${960 + R * Math.cos(a1)} ${540 + R * Math.sin(a1)} Z` : '';
}).join(' ');
const star = (cx: number, cy: number, r: number) => Array.from({length: 10}).map((_, i) => {
  const a = (i * 36 - 90) * (Math.PI / 180), rr = i % 2 === 0 ? r : r * 0.382;
  return `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`;
}).join(' ');

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#8E1B2B'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={1920} height={1080} fill="#B3212F" />
      <path d={rays} fill="#D7263D" />
      <polygon points={star(960, 540, 760)} fill="#F4C430" opacity={0.16} />
      <rect x={0} y={0} width={1920} height={70} fill="#F4C430" />
      <rect x={0} y={1010} width={1920} height={70} fill="#F4C430" />
      {Array.from({length: 24}).map((_, i) => <polygon key={i} points={star(60 + i * 80, 35, 20)} fill="#B3212F" />)}
      {Array.from({length: 24}).map((_, i) => <polygon key={'b' + i} points={star(60 + i * 80, 1045, 20)} fill="#B3212F" />)}
    </svg>
    <div style={{position: 'absolute', inset: 0, opacity: 0.85}}>
      <MapView cam={{...camFor(null), s: 1.55, y: 500}} sea="rgba(0,0,0,0)" base="#6E1020" fills={{UZB: C.yashil}} />
    </div>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(26,26,26,0.05) 0%, rgba(26,26,26,0.5) 100%)'}} />
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 6, flexDirection: 'column'}}>
      <div style={line(250, C.ink)}>Agar SSSR</div>
      <div style={line(330, C.sariq)}>qaytsa?</div>
    </AbsoluteFill>
  </AbsoluteFill>
);
