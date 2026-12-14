import React from 'react';
import { OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { CameraKeyframe, CameraRig } from '../../components/CameraRig';
import { PillBadge } from '../../components/PillBadge';
import { clampedInterpolate, EASING } from '../../theme/easing';
import { COLORS, FONT_FAMILY } from '../../theme/tokens';

export interface CinematicAppSceneProps {
  durationInFrames: number;
  clipFile: string;
  playbackRate: number;
  stepPill: string;
  headline: string;
  subline: string;
  cameraKeyframes: CameraKeyframe[];
}

/**
 * Wraps a real live 1440x810 RWA Parity recording inside a matte Phantom-style
 * floating browser frame driven by CameraRig zoom/pan choreography and an
 * unclipped HUD overlay.
 */
export const CinematicAppScene: React.FC<CinematicAppSceneProps> = ({
  durationInFrames,
  clipFile,
  playbackRate,
  stepPill,
  headline,
  subline,
  cameraKeyframes,
}) => {
  const frame = useCurrentFrame();

  const enterOpacity = clampedInterpolate(frame, [0, 14], [0, 1], EASING.smoothOut);
  const exitOpacity = clampedInterpolate(
    frame,
    [durationInFrames - 14, durationInFrames],
    [1, 0],
    EASING.smoothOut
  );
  const sceneOpacity = Math.min(enterOpacity, exitOpacity);

  const hudSlide = clampedInterpolate(frame, [8, 28], [0, 1], EASING.smoothOut);

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: sceneOpacity }}>
      {/* Dynamic Camera Zoom/Pan Layer around the Floating Browser Window */}
      <CameraRig
        durationInFrames={durationInFrames}
        keyframes={cameraKeyframes}
        microDrift={false}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: 22,
          }}
        >
          <div
            style={{
              width: 1580,
              borderRadius: 22,
              overflow: 'hidden',
              backgroundColor: '#121214',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow:
                '0 36px 90px rgba(0, 0, 0, 0.82), 0 0 60px rgba(255, 255, 255, 0.06)',
            }}
          >
            {/* Minimalist Matte Browser Chrome Bar */}
            <div
              style={{
                height: 36,
                backgroundColor: '#18181C',
                borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 16px',
                fontFamily: FONT_FAMILY,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ width: 10, height: 10, borderRadius: 99, background: 'rgba(255,255,255,0.2)' }} />
                <span style={{ width: 10, height: 10, borderRadius: 99, background: 'rgba(255,255,255,0.2)' }} />
                <span style={{ width: 10, height: 10, borderRadius: 99, background: 'rgba(255,255,255,0.2)' }} />
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#9B9BA6',
                  letterSpacing: '0.02em',
                  backgroundColor: '#121214',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 8,
                  padding: '3px 16px',
                }}
              >
                rwa-parity-delta.vercel.app
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#2EC971',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                ● LIVE
              </div>
            </div>

            {/* Real Live App Screen Recording (16:9 -> 1580x889) */}
            <div style={{ width: 1580, height: 889, backgroundColor: '#121214' }}>
              <OffthreadVideo
                src={staticFile(clipFile)}
                playbackRate={playbackRate}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </div>
      </CameraRig>

      {/* Unclipped HUD Top-Left Step Pill */}
      <PillBadge text={stepPill} x={245} y={66} enterFrame={4} scale={0.86} />

      {/* Unclipped Bottom-Left Compact Callout Card (stays clear of right drawer) */}
      <div
        style={{
          position: 'absolute',
          left: 52,
          bottom: 40,
          transform: `translateY(${(1 - hudSlide) * 18}px)`,
          opacity: hudSlide,
          backgroundColor: 'rgba(12, 12, 16, 0.88)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 16,
          padding: '14px 22px',
          backdropFilter: 'blur(10px)',
          fontFamily: FONT_FAMILY,
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
          maxWidth: 640,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: COLORS.white,
            letterSpacing: '-0.015em',
            lineHeight: 1.2,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            marginTop: 4,
            fontSize: 14,
            fontWeight: 500,
            color: COLORS.midGrey,
            letterSpacing: '0.01em',
          }}
        >
          {subline}
        </div>
      </div>
    </div>
  );
};
