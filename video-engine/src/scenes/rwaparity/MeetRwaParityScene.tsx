import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraKeyframe, CameraRig } from '../../components/CameraRig';
import { PawnCharacter } from '../../components/PawnCharacter';
import { PillBadge } from '../../components/PillBadge';
import { PunchlineCallout } from '../../components/PunchlineCallout';
import { SpotlightCone } from '../../components/SpotlightCone';
import { clampedInterpolate, EASING } from '../../theme/easing';
import { COLORS, FONT_FAMILY, VIDEO_CONFIG } from '../../theme/tokens';

interface Props {
  durationInFrames: number;
}

export const MeetRwaParityScene: React.FC<Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = clampedInterpolate(frame, [0, 16], [0, 1], EASING.smoothOut);
  const exitOpacity = clampedInterpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [1, 0],
    EASING.smoothOut
  );
  const sceneOpacity = Math.min(enterOpacity, exitOpacity);

  const convergeT = clampedInterpolate(
    frame,
    [6, durationInFrames - 12],
    [0, 1],
    EASING.smoothInOut
  );

  const logoPop = clampedInterpolate(
    frame,
    [Math.round(fps * 0.8), Math.round(fps * 2.2)],
    [0, 1],
    EASING.smoothOut
  );

  const cameraKeyframes: CameraKeyframe[] = [
    { t: 0.0, scale: 1.48, x: 0, y: -30 },
    { t: 0.48, scale: 1.15, x: 0, y: 0 },
    { t: 0.85, scale: 1.0, x: 0, y: 0 },
    { t: 1.0, scale: 1.0, x: 0, y: 0 },
  ];

  const leftX = 320 + convergeT * 430;
  const rightX = 1600 - convergeT * 430;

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
            bottomY={920}
            bottomWidth={760}
            opacity={0.55 + convergeT * 0.4}
          />

          {/* Converging Data Lines */}
          <line
            x1="280"
            y1="470"
            x2={leftX}
            y2="470"
            stroke={COLORS.white}
            strokeWidth="3"
            strokeDasharray="10 8"
            opacity={0.75}
          />
          <line
            x1="1640"
            y1="470"
            x2={rightX}
            y2="470"
            stroke={COLORS.white}
            strokeWidth="3"
            strokeDasharray="10 8"
            opacity={0.75}
          />

          {/* Left Node: CoinGecko RWAs API */}
          <g transform="translate(340, 470)">
            <rect
              x="-145"
              y="-42"
              width="290"
              height="84"
              rx="18"
              fill="#111116"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2"
            />
            <text
              x="0"
              y="-4"
              textAnchor="middle"
              fill={COLORS.white}
              fontFamily={FONT_FAMILY}
              fontSize="20"
              fontWeight="800"
              letterSpacing="0.06em"
            >
              COINGECKO API
            </text>
            <text
              x="0"
              y="22"
              textAnchor="middle"
              fill={COLORS.midGrey}
              fontFamily={FONT_FAMILY}
              fontSize="13"
              fontWeight="600"
              letterSpacing="0.12em"
            >
              RWAs + SOLANA ONCHAIN
            </text>
          </g>

          {/* Right Node: Solana DEX & RPC */}
          <g transform="translate(1580, 470)">
            <rect
              x="-145"
              y="-42"
              width="290"
              height="84"
              rx="18"
              fill="#111116"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2"
            />
            <text
              x="0"
              y="-4"
              textAnchor="middle"
              fill={COLORS.white}
              fontFamily={FONT_FAMILY}
              fontSize="20"
              fontWeight="800"
              letterSpacing="0.06em"
            >
              SOLANA MAINNET
            </text>
            <text
              x="0"
              y="22"
              textAnchor="middle"
              fill={COLORS.midGrey}
              fontFamily={FONT_FAMILY}
              fontSize="13"
              fontWeight="600"
              letterSpacing="0.12em"
            >
              RAYDIUM · TOKEN-2022 · RPC
            </text>
          </g>

          {/* Center Emblem: RWA Parity */}
          <g
            transform={`translate(960, 470) scale(${0.8 + logoPop * 0.2})`}
            filter="url(#strong-glow)"
            opacity={logoPop}
          >
            <circle cx="0" cy="0" r={155 + convergeT * 20} fill="url(#hero-aura)" opacity={0.7} />
            <rect x="-86" y="-86" width="172" height="172" rx="38" fill={COLORS.white} />
            {/* Signature RWA Parity double-line emblem */}
            <line x1="-46" y1="-22" x2="46" y2="-22" stroke="#0A0A0D" strokeWidth="14" strokeLinecap="round" />
            <line x1="-46" y1="22" x2="46" y2="22" stroke="#0A0A0D" strokeWidth="14" strokeLinecap="round" />
            <circle cx="-18" cy="-22" r="14" fill="#0A0A0D" />
            <circle cx="18" cy="22" r="14" fill="#0A0A0D" />
          </g>

          <PawnCharacter
            x={960}
            y={825}
            scale={0.85}
            glowIntensity={0.6 + convergeT * 0.4}
            showFloorHalo
            haloProgress={convergeT}
          />
        </svg>
      </CameraRig>

      {/* Unclipped HUD */}
      <PillBadge text="MEET RWA PARITY" x={960} y={120} enterFrame={6} />
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 215,
          transform: `translate(-50%, -50%) translateY(${(1 - logoPop) * 14}px)`,
          opacity: logoPop,
          fontFamily: FONT_FAMILY,
          fontSize: 72,
          fontWeight: 900,
          letterSpacing: '-0.03em',
          color: COLORS.white,
          textShadow: '0 0 36px rgba(255,255,255,0.35)',
          whiteSpace: 'nowrap',
        }}
      >
        RWA PARITY
      </div>
      <PunchlineCallout
        text="PRICED. PROVEN. VERIFIED."
        subtext="LIVE DISLOCATIONS · 7D REVERSION · TRUE NET EDGE"
        x={960}
        y={945}
        enterFrame={Math.round(durationInFrames * 0.56)}
        exitFrame={durationInFrames - 10}
        fontSize={54}
      />
    </div>
  );
};
