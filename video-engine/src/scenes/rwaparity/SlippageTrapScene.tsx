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

export const SlippageTrapScene: React.FC<Props> = ({ durationInFrames }) => {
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

  const crushT = clampedInterpolate(
    frame,
    [Math.round(fps * 2.5), Math.round(fps * 7.5)],
    [0, 1],
    EASING.smoothInOut
  );

  // Net edge drops from +150 bps down to -60 bps as slippage crushes it
  const displayBps = Math.round(150 - crushT * 210);

  const pools = [
    { label: 'ISSUER A · xSTOCKS', tvl: '$4.1M TVL', height: 220, x: 1180, bright: true },
    { label: 'ISSUER B · BACKPACK', tvl: '$978K TVL', height: 130, x: 1390, bright: false },
    { label: 'ISSUER C · THIN POOL', tvl: '$1.6K TVL', height: 26, x: 1600, bright: false },
  ];

  const cameraKeyframes: CameraKeyframe[] = [
    { t: 0.0, scale: 1.35, x: -290, y: -40 },
    { t: 0.42, scale: 1.42, x: -240, y: 20 },
    { t: 0.72, scale: 1.32, x: 320, y: 20 },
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
            topX={580}
            topWidth={160}
            bottomX={580}
            bottomY={880}
            bottomWidth={560}
            opacity={0.4 + sweepT * 0.3}
          />

          {/* LEFT: Gross Spread vs Slippage Crush Bars */}
          <g transform="translate(260, 290)">
            {/* Gross Spread Bar */}
            <text
              x="0"
              y="0"
              fill={COLORS.midGrey}
              fontFamily={FONT_FAMILY}
              fontSize="18"
              fontWeight="700"
              letterSpacing="0.14em"
            >
              GROSS SPREAD (+150 BPS)
            </text>
            <rect
              x="0"
              y="22"
              width={460 * Math.min(1, sweepT * 2.4)}
              height="52"
              rx="12"
              fill={COLORS.white}
              filter="url(#soft-glow)"
            />

            {/* Slippage + Fee Deduction Bar */}
            <text
              x="0"
              y="132"
              fill={COLORS.midGrey}
              fontFamily={FONT_FAMILY}
              fontSize="18"
              fontWeight="700"
              letterSpacing="0.14em"
            >
              PRICE IMPACT + POOL FEES (-210 BPS)
            </text>
            <rect
              x="0"
              y="154"
              width={580 * crushT}
              height="52"
              rx="12"
              fill="#1E1E26"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="2.5"
              strokeDasharray="10 6"
            />

            {/* Net Result Meter */}
            <line
              x1="0"
              y1="256"
              x2="600"
              y2="256"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2"
            />
            <text
              x="0"
              y="302"
              fill={COLORS.white}
              fontFamily={FONT_FAMILY}
              fontSize="28"
              fontWeight="800"
              letterSpacing="0.04em"
            >
              {crushT < 0.65 ? 'LOOKS PROFITABLE...' : 'NET EDGE: -60 BPS (LOSS)'}
            </text>
          </g>

          {/* RIGHT: 3 Fragmented Solana Issuer Liquidity Bars */}
          <g>
            <line
              x1="1080"
              y1="720"
              x2="1720"
              y2="720"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="2"
            />
            {pools.map((p, idx) => {
              const barReveal = clampedInterpolate(
                frame,
                [Math.round(fps * (5.2 + idx * 0.9)), Math.round(fps * (6.8 + idx * 0.9))],
                [0, 1],
                EASING.smoothOut
              );
              const h = Math.max(8, p.height * barReveal);
              return (
                <g key={p.label}>
                  <rect
                    x={p.x - 56}
                    y={720 - h}
                    width="112"
                    height={h}
                    rx="10"
                    fill={p.bright ? COLORS.white : '#1A1A22'}
                    stroke={p.bright ? COLORS.white : 'rgba(255,255,255,0.3)'}
                    strokeWidth="2"
                    filter={p.bright ? 'url(#soft-glow)' : undefined}
                  />
                  <text
                    x={p.x}
                    y={720 - h - 18}
                    textAnchor="middle"
                    fill={p.bright ? COLORS.white : COLORS.midGrey}
                    fontFamily={FONT_FAMILY}
                    fontSize="19"
                    fontWeight="800"
                    opacity={barReveal}
                  >
                    {p.tvl}
                  </text>
                  <text
                    x={p.x}
                    y={756}
                    textAnchor="middle"
                    fill={COLORS.midGrey}
                    fontFamily={FONT_FAMILY}
                    fontSize="13"
                    fontWeight="700"
                    letterSpacing="0.08em"
                    opacity={barReveal}
                  >
                    {p.label.split(' · ')[1]}
                  </text>
                </g>
              );
            })}
          </g>

          <PawnCharacter
            x={940}
            y={820}
            scale={0.8}
            glowIntensity={0.35 + sweepT * 0.35}
            showFloorHalo
            haloProgress={sweepT}
          />
        </svg>
      </CameraRig>

      {/* Unclipped HUD */}
      <PillBadge text="THE SLIPPAGE TRAP" x={260} y={110} enterFrame={6} />
      <RollingCounter
        label="TRUE NET EDGE (BPS)"
        value={displayBps}
        prefix={displayBps > 0 ? '+' : ''}
        suffix=" bps"
        x={1820}
        y={135}
        align="right"
        fontSize={106}
      />
      <PunchlineCallout
        text="SLIPPAGE WINS."
        subtext="GROSS SPREAD ≠ REALIZABLE PROFIT"
        x={960}
        y={945}
        enterFrame={Math.round(durationInFrames * 0.62)}
        exitFrame={durationInFrames - 10}
      />
    </div>
  );
};
