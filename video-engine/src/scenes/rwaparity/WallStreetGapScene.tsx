import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraKeyframe, CameraRig } from '../../components/CameraRig';
import { PawnCharacter } from '../../components/PawnCharacter';
import { PillBadge } from '../../components/PillBadge';
import { PunchlineCallout } from '../../components/PunchlineCallout';
import { RollingCounter } from '../../components/RollingCounter';
import { SpotlightCone } from '../../components/SpotlightCone';
import { clampedInterpolate, EASING } from '../../theme/easing';
import { COLORS, FONT_FAMILY, VIDEO_CONFIG } from '../../theme/tokens';

interface Props {
  durationInFrames: number;
}

export const WallStreetGapScene: React.FC<Props> = ({ durationInFrames }) => {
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

  const sweepT = clampedInterpolate(
    frame,
    [6, durationInFrames - 12],
    [0, 1],
    EASING.smoothInOut
  );

  // Wall Street clock freezes at 4:00 PM; Solana ring spins continuously 24/7
  const solanaAngle = frame * 1.45;
  const splitMagnitude = clampedInterpolate(
    frame,
    [Math.round(fps * 3.5), durationInFrames - Math.round(fps * 2)],
    [0, 1],
    EASING.smoothInOut
  );

  // Dynamic price split curves (Global Ref flat after 4 PM vs Solana DEX oscillating 24/7)
  const curvePointsRef: string[] = [];
  const curvePointsDex: string[] = [];
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    if (u > sweepT) break;
    const x = 360 + u * 1200;
    const baseY = 740 - Math.sin(u * 4.5) * 18;
    const refY = u < 0.35 ? baseY : 740 - Math.sin(0.35 * 4.5) * 18;
    const div = u < 0.35 ? 0 : (u - 0.35) * splitMagnitude;
    const dexY = refY - Math.sin(u * 14 + frame * 0.04) * (120 * div) - 55 * div;
    curvePointsRef.push(`${x.toFixed(1)},${refY.toFixed(1)}`);
    curvePointsDex.push(`${x.toFixed(1)},${dexY.toFixed(1)}`);
  }

  const cameraKeyframes: CameraKeyframe[] = [
    { t: 0.0, scale: 1.38, x: -320, y: -110 },
    { t: 0.32, scale: 1.35, x: 320, y: -110 },
    { t: 0.65, scale: 1.18, x: 0, y: 120 },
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
            topX={1240}
            topWidth={140}
            bottomX={1240}
            bottomY={920}
            bottomWidth={540}
            opacity={0.45 + sweepT * 0.35}
          />

          {/* LEFT: Wall Street Clock (Locked at 4:00 PM ET) */}
          <g transform="translate(640, 410)">
            <circle
              cx="0"
              cy="0"
              r="142"
              fill="#0D0D11"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="3"
            />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={Math.sin(a) * 116}
                  y1={-Math.cos(a) * 116}
                  x2={Math.sin(a) * 128}
                  y2={-Math.cos(a) * 128}
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="2.5"
                />
              );
            })}
            {/* Frozen 4:00 hands */}
            <line x1="0" y1="0" x2="0" y2="-82" stroke={COLORS.midGrey} strokeWidth="5" strokeLinecap="round" />
            <line x1="0" y1="0" x2="58" y2="34" stroke={COLORS.midGrey} strokeWidth="6" strokeLinecap="round" />
            <circle cx="0" cy="0" r="8" fill={COLORS.midGrey} />
            {/* Closed Label */}
            <rect
              x="-110"
              y="166"
              width="220"
              height="38"
              rx="19"
              fill="#17171D"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="191"
              textAnchor="middle"
              fill={COLORS.midGrey}
              fontFamily={FONT_FAMILY}
              fontSize="16"
              fontWeight="700"
              letterSpacing="0.12em"
            >
              WALL ST · CLOSED
            </text>
          </g>

          {/* RIGHT: Solana 24/7 Active Orbital Ring */}
          <g transform="translate(1240, 410)" filter="url(#strong-glow)">
            <circle
              cx="0"
              cy="0"
              r="146"
              fill="#0D0D11"
              stroke={COLORS.white}
              strokeWidth="3.5"
              strokeDasharray="14 10"
              transform={`rotate(${solanaAngle})`}
            />
            <circle
              cx="0"
              cy="0"
              r="112"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="2"
              transform={`rotate(${-solanaAngle * 0.6})`}
            />
            <text
              x="0"
              y="14"
              textAnchor="middle"
              fill={COLORS.white}
              fontFamily={FONT_FAMILY}
              fontSize="44"
              fontWeight="900"
              letterSpacing="-0.03em"
            >
              24 / 7
            </text>
            <rect
              x="-96"
              y="166"
              width="192"
              height="38"
              rx="19"
              fill={COLORS.white}
            />
            <text
              x="0"
              y="191"
              textAnchor="middle"
              fill={COLORS.pillText}
              fontFamily={FONT_FAMILY}
              fontSize="16"
              fontWeight="800"
              letterSpacing="0.12em"
            >
              SOLANA · LIVE
            </text>
          </g>

          {/* Center Dividing Price Curves */}
          <g>
            <line
              x1="360"
              y1="740"
              x2="1560"
              y2="740"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            {curvePointsRef.length > 1 && (
              <polyline
                fill="none"
                stroke={COLORS.midGrey}
                strokeWidth="3"
                strokeDasharray="8 6"
                points={curvePointsRef.join(' ')}
              />
            )}
            {curvePointsDex.length > 1 && (
              <polyline
                fill="none"
                stroke={COLORS.white}
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#soft-glow)"
                points={curvePointsDex.join(' ')}
              />
            )}
          </g>

          <PawnCharacter
            x={960}
            y={860}
            scale={0.82}
            glowIntensity={0.45 + sweepT * 0.4}
            showFloorHalo
            haloProgress={sweepT}
          />
        </svg>
      </CameraRig>

      {/* Unclipped HUD Layer */}
      <PillBadge text="THE 24/7 GAP" x={230} y={110} enterFrame={6} />
      <RollingCounter
        label="PEAK DISLOCATION"
        value={1 + splitMagnitude * 9}
        prefix="+"
        suffix="%"
        x={1820}
        y={135}
        align="right"
        fontSize={116}
      />
      <PunchlineCallout
        text="MARKETS SPLIT."
        subtext="WALL STREET CLOSES · SOLANA NEVER DOES"
        x={960}
        y={945}
        enterFrame={Math.round(durationInFrames * 0.62)}
        exitFrame={durationInFrames - 10}
      />
    </div>
  );
};
