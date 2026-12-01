import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {MONT, ensureFonts} from './fonts';
ensureFonts();

// Worn, chipped war-poster lettering: rough edges + speckle holes (SVG filter), thick white outline.
const line = (size: number, color: string): React.CSSProperties => ({
  fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 0.9, color, textAlign: 'center', textTransform: 'uppercase',
  WebkitTextStroke: '28px #F2EFE6', paintOrder: 'stroke fill', letterSpacing: -4, whiteSpace: 'nowrap',
  filter: 'url(#worn)',
});

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <defs>
        <filter id="worn" x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="4" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="9" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -22 15.6" result="keep" />
          <feComposite in="rough" in2="keep" operator="in" result="out" />
          <feDropShadow in="out" dx="0" dy="10" stdDeviation="9" flood-color="#000" flood-opacity="0.75" />
        </filter>
      </defs>
    </svg>
    <Img src={staticFile('soldier_bg.png')} style={{position: 'absolute', inset: 0, width: 1920, height: 1080, filter: 'contrast(1.1) brightness(1.15) saturate(0.85)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 100%)'}} />
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 0}}>
      <div style={line(250, '#161616')}>Agar SSSR</div>
      <div style={line(330, '#D9A62E')}>qaytsa?</div>
    </AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.5) 100%)'}} />
  </AbsoluteFill>
);
