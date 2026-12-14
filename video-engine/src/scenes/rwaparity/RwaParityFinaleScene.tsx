import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraKeyframe, CameraRig } from '../../components/CameraRig';
import { PawnCharacter } from '../../components/PawnCharacter';
import { SpotlightCone } from '../../components/SpotlightCone';
import { clampedInterpolate, EASING } from '../../theme/easing';
import { COLORS, FONT_FAMILY, VIDEO_CONFIG } from '../../theme/tokens';

interface Props {
  durationInFrames: number;
}

export const RwaParityFinaleScene: React.FC<Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = clampedInterpolate(frame, [0, 16], [0, 1], EASING.smoothOut);
  const exitOpacity = clampedInterpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    EASING.smoothOut
  );
  const sceneOpacity = Math.min(enterOpacity, exitOpacity);

  const bloomT = clampedInterpolate(
    frame,
    [6, durationInFrames - 12],
    [0, 1],
    EASING.smoothInOut
  );
  const h1 = clampedInterpolate(
    frame,
    [Math.round(fps * 0.35), Math.round(fps * 1.0)],
    [0, 1],
    EASING.smoothOut
  );
  const h2 = clampedInterpolate(
    frame,
    [Math.round(fps * 1.1), Math.round(fps * 1.8)],
    [0, 1],
    EASING.smoothOut
  );

  const cameraKeyframes: CameraKeyframe[] = [
    { t: 0.0, scale: 1.32, x: 0, y: 80 },
    { t: 0.55, scale: 1.1, x: 0, y: 20 },
    { t: 1.0, scale: 1.0, x: 0, y: 0 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: sceneOpacity }}>
      <CameraRig durationInFrames={durationInFrames} keyframes={cameraKeyframes}>
        <svg
          width={VIDEO_CONFIG.width}
          height={VIDEO_CONFIG.height}
          viewBox={`0 0 ${VIDEO_CONFIG.width} ${VIDEO_CONFIG.height}`}
        >
          <SpotlightCone
            topX={960}
            topWidth={190}
            bottomX={960}
            bottomY={930}
            bottomWidth={780}
            opacity={0.55 + bloomT * 0.45}
          />

          {/* Glowing Floating RWA Parity Emblem */}
          <g
            transform={`translate(960, ${555 + Math.sin(frame * 0.06) * 7})`}
            filter="url(#strong-glow)"
          >
            <circle cx="0" cy="0" r={160 + bloomT * 26} fill="url(#hero-aura)" opacity={0.7} />
            <rect x="-66" y="-66" width="132" height="132" rx="30" fill={COLORS.white} />
            <line x1="-35" y1="-16" x2="35" y2="-16" stroke="#0A0A0D" strokeWidth="11" strokeLinecap="round" />
            <line x1="-35" y1="16" x2="35" y2="16" stroke="#0A0A0D" strokeWidth="11" strokeLinecap="round" />
            <circle cx="-13" cy="-16" r="11" fill="#0A0A0D" />
            <circle cx="13" cy="16" r="11" fill="#0A0A0D" />
          </g>

          <PawnCharacter
            x={960}
            y={860}
            scale={0.92}
            glowIntensity={0.7 + bloomT * 0.3}
            showFloorHalo
            haloProgress={0.5 + bloomT * 0.5}
            armPose="celebrate"
            sunburstOpacity={bloomT}
          />
        </svg>
      </CameraRig>

      {/* Unclipped Finale Headlines & URLs */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 190,
          transform: `translate(-50%, -50%) translateY(${(1 - h1) * 16}px)`,
          opacity: h1,
          textAlign: 'center',
          fontFamily: FONT_FAMILY,
        }}
      >
        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            color: COLORS.white,
            textShadow: '0 0 36px rgba(255,255,255,0.42)',
            whiteSpace: 'nowrap',
          }}
        >
          RWA PARITY
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: COLORS.midGrey,
            whiteSpace: 'nowrap',
          }}
        >
          COINGECKO PRO API · SOLANA MAINNET · RAYDIUM
        </div>
      </div>

      {/* Live URL & Attribution Lockup */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 945,
          transform: `translate(-50%, -50%) translateY(${(1 - h2) * 14}px)`,
          opacity: h2,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          fontFamily: FONT_FAMILY,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.white,
            color: COLORS.pillText,
            fontSize: 22,
            fontWeight: 800,
            padding: '12px 28px',
            borderRadius: 999,
            letterSpacing: '0.02em',
            boxShadow: '0 0 28px rgba(255,255,255,0.35)',
            whiteSpace: 'nowrap',
          }}
        >
          rwa-parity-delta.vercel.app
        </div>
        <div
          style={{
            backgroundColor: '#16161B',
            border: '1px solid rgba(255,255,255,0.18)',
            color: COLORS.softWhite,
            fontSize: 18,
            fontWeight: 700,
            padding: '12px 24px',
            borderRadius: 999,
            whiteSpace: 'nowrap',
          }}
        >
          Powered by CoinGecko API
        </div>
      </div>
    </div>
  );
};
