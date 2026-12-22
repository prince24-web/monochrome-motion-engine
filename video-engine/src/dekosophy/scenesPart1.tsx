import React from 'react';
import {
  Img,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import {
  asset,
  ChapterMatBoard,
  LessonCard,
  PersonIcon,
  PolaroidCard,
  RealtimeChart,
  SubCounterDark,
  Surface,
  YouTubePhone,
} from './primitives';
import { COLORS, FONTS } from './theme';

export interface SceneProps {
  localFrame: number;
  durationFrames: number;
}

/* ---------------- INTRO (s01 - s04) ---------------- */

export const S01IntroComment: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const { fps } = useVideoConfig();
  const p = localFrame / Math.max(1, durationFrames);
  const cardEnter = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 100 } });
  const showWatchPage = p > 0.36;
  const watchEnter = spring({
    frame: Math.max(0, localFrame - Math.floor(durationFrames * 0.36)),
    fps,
    config: { damping: 16, stiffness: 95 },
  });
  const zoomIn = interpolate(p, [0.7, 1], [1, 1.48], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subNum = Math.round(interpolate(p, [0.72, 0.96], [49968, 50000], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));

  return (
    <Surface kind="paper">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${showWatchPage ? zoomIn : 1})`,
          transformOrigin: '50% 62%',
        }}
      >
        {!showWatchPage ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 36,
              transform: `translateY(${(1 - cardEnter) * 32}px)`,
              opacity: cardEnter,
            }}
          >
            {/* Dark YouTube Pinned Comment Card */}
            <div
              style={{
                width: 1120,
                backgroundColor: '#131315',
                borderRadius: 20,
                padding: '28px 34px',
                display: 'flex',
                gap: 22,
                boxShadow: '0 28px 70px rgba(0,0,0,0.22)',
                color: '#FFFFFF',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  backgroundColor: '#0F6B54',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                M
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, color: '#A1A1AA', marginBottom: 6 }}>
                  Pinned by @dekosophy
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 17, fontWeight: 600 }}>@michaolszewski4510</span>
                  <span style={{ fontSize: 15, color: '#9CA3AF' }}>6 months ago</span>
                </div>
                <div style={{ fontSize: 22, lineHeight: 1.4, color: '#F4F4F5' }}>
                  the fact that this channel is only 2 months old and already at 4.5k subscribers,
                  proves his point perfectly
                </div>
                <div style={{ display: 'flex', gap: 22, marginTop: 14, fontSize: 15, color: '#A1A1AA' }}>
                  <span>&#128077; 1.6K</span>
                  <span>&#128078;</span>
                  <span>&#10084;&#65039;</span>
                  <span>Reply</span>
                </div>
              </div>
            </div>
            <div style={{ fontFamily: FONTS.serif, fontSize: 28, color: '#8E8E88' }}>
              Six months ago
            </div>
          </div>
        ) : (
          <div
            style={{
              width: 900,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              opacity: watchEnter,
              transform: `scale(${0.92 + watchEnter * 0.08})`,
            }}
          >
            {/* Video Thumbnail */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 500,
                borderRadius: 18,
                overflow: 'hidden',
                boxShadow: '0 26px 65px rgba(0,0,0,0.22)',
              }}
            >
              <Img
                src={asset('deko_15_33mNNlz01-E.jpg')}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  right: 16,
                  bottom: 14,
                  backgroundColor: 'rgba(0,0,0,0.85)',
                  color: '#FFFFFF',
                  fontSize: 15,
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: 6,
                }}
              >
                5:13
              </div>
            </div>

            {/* Title & Channel Row */}
            <div>
              <div style={{ fontSize: 30, fontWeight: 700, color: '#0F0F0F' }}>
                The Art of Winning at Anything (Even If You&apos;re Lost Right Now)
              </div>
              <div style={{ fontSize: 17, color: '#606060', marginTop: 4 }}>
                1.4M views &middot; 6 months ago
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 14,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <Img
                    src={asset('dekosophy_avatar.jpg')}
                    style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: '#0F0F0F' }}>Dekosophy</div>
                    <div
                      style={{
                        fontSize: 17,
                        color: subNum >= 50000 ? COLORS.red : '#606060',
                        fontWeight: subNum >= 50000 ? 700 : 500,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {subNum.toLocaleString()} subscribers
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: '#0F0F0F',
                    color: '#FFFFFF',
                    padding: '10px 24px',
                    borderRadius: 24,
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  Subscribe
                </div>
              </div>
            </div>

            {/* Compact pinned comment underneath */}
            <div
              style={{
                backgroundColor: '#131315',
                borderRadius: 14,
                padding: '16px 22px',
                display: 'flex',
                gap: 14,
                color: '#FFFFFF',
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  backgroundColor: '#0F6B54',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                M
              </div>
              <div style={{ fontSize: 16, color: '#E4E4E7' }}>
                <span style={{ color: '#A1A1AA', fontSize: 13 }}>@michaolszewski4510 &middot; 6 months ago</span>
                <div style={{ marginTop: 4 }}>
                  the fact that this channel is only 2 months old and already at 4.5k subscribers, proves his point perfectly
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Surface>
  );
};

export const S02Intro50k: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.52) {
    const count = interpolate(p, [0, 0.45], [50000, 28], { extrapolateRight: 'clamp' });
    return <SubCounterDark count={count} badge={p > 0.28 ? 'MARCH' : 'TODAY'} localFrame={localFrame} />;
  }
  const bars = [
    0.4, 0.32, 0.5, 0.45, 0.62, 0.55, 0.72, 0.68, 0.85, 0.78, 0.92, 0.88,
    0.76, 0.64, 0.45, 0.35, 0.28, 0.22, 0.16, 0.18, 0.14, 0.19, 0.12, 0.15,
    0.11, 0.14, 0.09, 0.13, 0.12, 0.16, 0.1, 0.14, 0.11, 0.15, 0.13, 0.12,
  ];
  return (
    <Surface kind="paper">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <RealtimeChart
          headlineCount="6,471"
          barColor={COLORS.red}
          bars={bars}
          localFrame={localFrame - Math.floor(durationFrames * 0.52)}
          width={760}
        />
      </div>
    </Surface>
  );
};

export const S03IntroLuck: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const { fps } = useVideoConfig();
  const p = localFrame / Math.max(1, durationFrames);
  const dekoPool = [
    'deko_00_3xtu4cKYdHc.jpg',
    'deko_01_jJlhwhwmfd8.jpg',
    'deko_02_4BxNHiwqUAY.jpg',
    'deko_05_3Tc2hB6O0ew.jpg',
    'deko_06_t0YRd3Agw_w.jpg',
    'deko_08_uivWPDxH8gU.jpg',
    'deko_11_dap2O7RdLAI.jpg',
    'deko_14_XNSfJu-4cjQ.jpg',
    'deko_15_33mNNlz01-E.jpg',
  ];

  if (p < 0.34) {
    const enter = spring({ frame: localFrame, fps, config: { damping: 16 } });
    return (
      <Surface kind="paper">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            opacity: enter,
          }}
        >
          <div style={{ display: 'flex', gap: 14 }}>
            {['L', 'U', 'C', 'K'].map((ch, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: i % 2 === 0 ? '#18181B' : '#FFFFFF',
                  color: i % 2 === 0 ? '#FFFFFF' : '#18181B',
                  fontFamily: FONTS.serif,
                  fontSize: 78,
                  fontWeight: 700,
                  padding: '8px 26px',
                  transform: `rotate(${(i - 1.5) * 4}deg)`,
                  boxShadow: '0 14px 30px rgba(0,0,0,0.16)',
                }}
              >
                {ch}
              </div>
            ))}
          </div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 42, color: '#6B6B6B' }}>
            or the algorithm
          </div>
        </div>
      </Surface>
    );
  }

  if (p < 0.56) {
    return (
      <Surface kind="paper">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.serif,
            fontSize: 82,
            gap: 20,
          }}
        >
          <span style={{ color: COLORS.red }}>Mine</span>
          <span style={{ color: '#A1A1AA' }}>changed</span>
        </div>
      </Surface>
    );
  }

  const calFrame = localFrame - Math.floor(durationFrames * 0.56);
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const visibleCount = Math.min(20, Math.floor(calFrame / 2.2));

  return (
    <Surface kind="paper">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ width: 1120 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginBottom: 22 }}>
            <span style={{ fontFamily: FONTS.serif, fontSize: 64, color: COLORS.ink }}>April</span>
            <span style={{ fontSize: 24, color: '#9CA3AF', fontWeight: 500 }}>2026</span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: 10,
              marginBottom: 10,
              fontSize: 13,
              fontWeight: 600,
              color: '#9CA3AF',
              letterSpacing: '0.12em',
            }}
          >
            {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10 }}>
            <div />
            <div />
            {days.map((day) => {
              const filled = day <= visibleCount;
              const is21 = day === 21;
              return (
                <div
                  key={day}
                  style={{
                    height: 82,
                    borderRadius: 8,
                    backgroundColor: '#FFFFFF',
                    border: is21 ? `3px solid ${COLORS.red}` : '1px solid rgba(0,0,0,0.08)',
                    overflow: 'hidden',
                    position: 'relative',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  }}
                >
                  {filled ? (
                    <Img
                      src={asset(dekoPool[day % dekoPool.length])}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.05)' }}
                    />
                  ) : null}
                  <div
                    style={{
                      position: 'absolute',
                      top: 6,
                      left: 8,
                      fontSize: 13,
                      fontWeight: 700,
                      color: filled ? '#FFFFFF' : '#71717A',
                      textShadow: filled ? '0 1px 3px rgba(0,0,0,0.8)' : 'none',
                    }}
                  >
                    {day}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Surface>
  );
};

export const S04IntroFive: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const { fps } = useVideoConfig();
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.38) {
    const enter = spring({ frame: localFrame, fps, config: { damping: 16 } });
    return (
      <Surface kind="paper">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${0.92 + enter * 0.08})`,
            opacity: enter,
          }}
        >
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: '-0.04em', color: '#111111' }}>
            everything
          </div>
          <div style={{ fontSize: 38, color: '#71717A', marginTop: 10 }}>
            I did after that month
          </div>
        </div>
      </Surface>
    );
  }
  const matFrame = localFrame - Math.floor(durationFrames * 0.38);
  return <ChapterMatBoard activeChapter={1} localFrame={matFrame} showStamp={p > 0.72} />;
};

/* ---------------- CHAPTER 01 (s05 - s11) ---------------- */

export const S05Ch1Funny: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const { fps } = useVideoConfig();
  const p = localFrame / Math.max(1, durationFrames);

  if (p < 0.14) {
    return (
      <Surface kind="paper">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.serif,
            fontSize: 82,
            color: '#4B5563',
          }}
        >
          Back in March
        </div>
      </Surface>
    );
  }

  const query = 'how to be funny';
  const typedLen = Math.min(query.length, Math.floor((localFrame - durationFrames * 0.14) / 2.2));
  const stacked = p > 0.54;
  const onlyMine = p > 0.76;
  const thumbs = ['ref_funny_1.jpg', 'ref_funny_2.jpg', 'ref_funny_3.jpg', 'ref_funny_4.jpg'];

  return (
    <Surface kind="paper">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 150,
          gap: 64,
        }}
      >
        {/* Search Bar */}
        {!onlyMine && (
          <div
            style={{
              width: 960,
              height: 78,
              borderRadius: 44,
              backgroundColor: '#FFFFFF',
              boxShadow: '0 14px 36px rgba(0,0,0,0.09)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 34px',
              fontSize: 28,
              color: '#18181B',
              gap: 18,
            }}
          >
            <span style={{ color: '#9CA3AF', fontSize: 28 }}>&#128269;</span>
            <span>
              {query.slice(0, Math.max(0, typedLen))}
              <span style={{ opacity: localFrame % 20 < 10 ? 1 : 0 }}>|</span>
            </span>
          </div>
        )}

        {/* Competing Thumbnails */}
        {!onlyMine ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 56 }}>
            <div style={{ display: 'flex', gap: stacked ? -220 : 28, alignItems: 'center', justifyContent: 'center' }}>
              {thumbs.map((t, i) => {
                const enter = spring({
                  frame: Math.max(0, localFrame - Math.floor(durationFrames * (0.24 + i * 0.06))),
                  fps,
                  config: { damping: 16 },
                });
                const rot = stacked ? (i - 1.5) * 4.5 : 0;
                const tx = stacked ? (i - 1.5) * -280 : 0;
                return (
                  <div
                    key={t}
                    style={{
                      width: 320,
                      height: 180,
                      borderRadius: 12,
                      overflow: 'hidden',
                      boxShadow: '0 18px 42px rgba(0,0,0,0.22)',
                      transform: `translateX(${tx}px) rotate(${rot}deg) scale(${enter})`,
                      opacity: enter,
                    }}
                  >
                    <Img src={asset(t)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                );
              })}
            </div>

            {stacked && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 300,
                    height: 168,
                    borderRadius: 12,
                    overflow: 'hidden',
                    boxShadow: '0 22px 48px rgba(0,0,0,0.25)',
                  }}
                >
                  <Img src={asset('deko_funny.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ fontSize: 18, color: '#71717A' }}>Dekosophy &middot; 2 weeks ago</div>
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              marginTop: 120,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 28,
            }}
          >
            <div
              style={{
                width: 460,
                height: 258,
                borderRadius: 16,
                overflow: 'hidden',
                boxShadow: '0 30px 70px rgba(0,0,0,0.25)',
              }}
            >
              <Img src={asset('deko_funny.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ fontSize: 22, color: '#71717A' }}>Dekosophy &middot; 1 month ago</div>
            <div style={{ fontFamily: FONTS.serif, fontSize: 48, color: COLORS.ink }}>
              So why would anyone pick mine?
            </div>
          </div>
        )}
      </div>
    </Surface>
  );
};

export const S06Ch1April: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const full = 'What could I make that nobody else on YouTube could make?';
  const chars = Math.min(full.length, Math.floor((localFrame / Math.max(1, durationFrames * 0.72)) * full.length));
  return (
    <Surface kind="paper">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            width: 1180,
            height: 86,
            borderRadius: 48,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 22px 55px rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 38px',
            gap: 20,
            fontSize: 30,
            color: '#18181B',
          }}
        >
          <span style={{ color: '#9CA3AF' }}>&#128269;</span>
          <span>
            {full.slice(0, chars)}
            <span style={{ opacity: localFrame % 18 < 9 ? 1 : 0 }}>|</span>
          </span>
        </div>
      </div>
    </Surface>
  );
};

export const S07Ch1Thiel: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const { fps } = useVideoConfig();
  const p = localFrame / Math.max(1, durationFrames);

  if (p < 0.34) {
    const enter = spring({ frame: localFrame, fps, config: { damping: 16 } });
    return (
      <Surface kind="crimson">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 110,
            padding: '0 140px',
          }}
        >
          <PolaroidCard
            src={asset('photo_peter_thiel.jpg')}
            label="Peter Thiel, PayPal Co-Founder"
            width={580}
            height={360}
            rotate={-2}
            style={{ opacity: enter, transform: `rotate(-2deg) scale(${0.92 + enter * 0.08})` }}
          />
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: 78,
              lineHeight: 1.15,
              color: '#FFFFFF',
              maxWidth: 640,
            }}
          >
            &ldquo;competition
            <br />
            <span style={{ color: 'rgba(255,255,255,0.65)' }}>is for</span> losers.&rdquo;
          </div>
        </div>
      </Surface>
    );
  }

  // Spotlight Crowd -> Solo
  const soloPhase = interpolate(p, [0.64, 0.82], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const crowdShift = -soloPhase * 920;

  return (
    <Surface kind="dark">
      {/* Top headline */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: FONTS.serif,
          fontSize: 54,
          color: '#D4D4D8',
        }}
      >
        {soloPhase < 0.5 ? (
          <>
            trying to be the <span style={{ color: COLORS.gold }}>best</span>
          </>
        ) : (
          <>
            the <span style={{ color: '#FFFFFF', fontWeight: 600 }}>only one</span> doing it
          </>
        )}
      </div>

      {/* Overhead spotlight cone */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 420,
          height: 760,
          background:
            'radial-gradient(ellipse at 50% 85%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 45%, rgba(0,0,0,0) 75%)',
          pointerEvents: 'none',
        }}
      />

      {/* Crowd of silhouettes */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 430,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: -18,
          transform: `translateX(${crowdShift}px)`,
        }}
      >
        {[0, 1, 2].map((row) => (
          <div
            key={row}
            style={{
              display: 'flex',
              gap: 36,
              marginTop: row === 0 ? 0 : -46,
              opacity: 0.25 + row * 0.16,
            }}
          >
            {Array.from({ length: 14 }).map((_, col) => (
              <PersonIcon key={col} color="#52525B" scale={0.9 + row * 0.14} />
            ))}
          </div>
        ))}
      </div>

      {/* Highlighted YOU figure */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 525,
          transform: 'translateX(-50%)',
          zIndex: 10,
        }}
      >
        <PersonIcon color="#FFFFFF" scale={1.35} label="you" />
      </div>
    </Surface>
  );
};

export const S08Ch1Skills: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const { fps } = useVideoConfig();
  const p = localFrame / Math.max(1, durationFrames);

  if (p < 0.14) {
    return (
      <Surface kind="crimson">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.serif,
            fontSize: 78,
          }}
        >
          what I already had
        </div>
      </Surface>
    );
  }

  const cards = [
    { src: 'photo_chess.jpg', label: 'competitive chess', x: 240, y: 170, rot: -3, at: 0.15 },
    { src: 'photo_code.jpg', label: 'code', x: 760, y: 150, rot: 2.5, at: 0.27 },
    { src: 'photo_cybersecurity.jpg', label: 'cybersecurity', x: 1280, y: 175, rot: -2, at: 0.39 },
    { src: 'photo_school_of_athens.jpg', label: 'storytelling', x: 260, y: 585, rot: 2, at: 0.51 },
    { src: 'photo_freud.jpg', label: 'psychology', x: 775, y: 600, rot: -2.5, at: 0.63 },
    { src: 'photo_einstein.jpg', label: 'science', x: 1275, y: 580, rot: 3, at: 0.74 },
  ];
  const dim = p > 0.82 ? 0.32 : 1;

  return (
    <Surface kind="crimson">
      {cards.map((c) => {
        const enter = spring({
          frame: Math.max(0, localFrame - Math.floor(durationFrames * c.at)),
          fps,
          config: { damping: 14, stiffness: 110 },
        });
        if (p < c.at) return null;
        return (
          <div
            key={c.label}
            style={{
              position: 'absolute',
              left: c.x,
              top: c.y,
              opacity: enter * dim,
              transform: `scale(${0.84 + enter * 0.16})`,
            }}
          >
            <PolaroidCard src={asset(c.src)} label={c.label} width={370} height={225} rotate={c.rot} />
          </div>
        );
      })}
      {p > 0.82 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.serif,
            fontSize: 78,
            color: '#FFFFFF',
            textShadow: '0 10px 40px rgba(0,0,0,0.65)',
          }}
        >
          almost nobody was mixing those
        </div>
      )}
    </Surface>
  );
};

export const S09Ch1Rule: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const { fps } = useVideoConfig();
  const p = localFrame / Math.max(1, durationFrames);
  const enter = spring({ frame: localFrame, fps, config: { damping: 15 } });

  if (p < 0.44) {
    const q = 'one big question?';
    const len = Math.min(q.length, Math.floor((localFrame / Math.max(1, durationFrames * 0.32)) * q.length));
    return (
      <Surface kind="crimson">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              width: 820,
              height: 410,
              backgroundColor: COLORS.cardBg,
              borderRadius: 16,
              boxShadow: '0 36px 90px rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONTS.serif,
              fontSize: 76,
              color: COLORS.ink,
              transform: `scale(${0.92 + enter * 0.08})`,
            }}
          >
            {q.slice(0, len)}
            <span style={{ opacity: localFrame % 16 < 8 ? 1 : 0 }}>|</span>
          </div>
        </div>
      </Surface>
    );
  }

  const cardEnter = spring({
    frame: Math.max(0, localFrame - Math.floor(durationFrames * 0.44)),
    fps,
    config: { damping: 16 },
  });
  return (
    <Surface kind="crimson">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'relative', transform: `scale(${0.92 + cardEnter * 0.08})`, opacity: cardEnter }}>
          {/* Handwritten tape tags */}
          <div
            style={{
              position: 'absolute',
              left: -130,
              top: -70,
              backgroundColor: '#F5F4EE',
              color: '#18181B',
              fontFamily: FONTS.hand,
              fontSize: 38,
              fontWeight: 700,
              padding: '8px 26px',
              transform: 'rotate(-4deg)',
              boxShadow: '0 12px 28px rgba(0,0,0,0.35)',
            }}
          >
            a chess comeback
          </div>
          <div
            style={{
              position: 'absolute',
              right: -120,
              top: -74,
              backgroundColor: '#F5F4EE',
              color: '#18181B',
              fontFamily: FONTS.hand,
              fontSize: 38,
              fontWeight: 700,
              padding: '8px 26px',
              transform: 'rotate(4deg)',
              boxShadow: '0 12px 28px rgba(0,0,0,0.35)',
            }}
          >
            the first one
          </div>

          <div
            style={{
              width: 820,
              height: 460,
              borderRadius: 16,
              border: '8px solid #FFFFFF',
              overflow: 'hidden',
              boxShadow: '0 36px 90px rgba(0,0,0,0.55)',
            }}
          >
            <Img src={asset('deko_15_33mNNlz01-E.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </div>
    </Surface>
  );
};

export const S10Ch1Lesson: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.62) {
    return (
      <LessonCard
        lessonNum="01"
        headline="Compete where you're the only one running."
        chapterLabel="CHAPTER 01 · BE THE ONLY ONE RUNNING"
        localFrame={localFrame}
      />
    );
  }
  return (
    <Surface kind="dark">
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: FONTS.serif,
          fontSize: 64,
        }}
      >
        a category <span style={{ color: COLORS.gold }}>of one</span>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 440,
          height: 760,
          background:
            'radial-gradient(ellipse at 50% 85%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 45%, rgba(0,0,0,0) 75%)',
        }}
      />
      <div style={{ position: 'absolute', left: '50%', top: 530, transform: 'translateX(-50%)' }}>
        <PersonIcon color="#FFFFFF" scale={1.4} />
      </div>
    </Surface>
  );
};

export const S11Ch1Bridge: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.62) {
    return (
      <Surface kind="dark">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              width: 720,
              height: 405,
              borderRadius: 16,
              overflow: 'hidden',
              boxShadow: '0 30px 90px rgba(204,28,41,0.35)',
            }}
          >
            <Img src={asset('deko_winning_old.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </Surface>
    );
  }
  return <ChapterMatBoard activeChapter={2} localFrame={localFrame - Math.floor(durationFrames * 0.62)} />;
};

/* ---------------- CHAPTER 02 (s12 - s17) ---------------- */

export const S12Ch2Original: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.45) {
    return (
      <Surface kind="paper">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.serif,
            fontSize: 66,
            textAlign: 'center',
            padding: '0 180px',
            lineHeight: 1.25,
          }}
        >
          <div>How Smart People Keep Winning at</div>
          <div>
            Everything <span style={{ color: COLORS.red }}>(No BS Guide)</span>
          </div>
        </div>
      </Surface>
    );
  }
  const flatBars = Array.from({ length: 36 }, (_, i) => 0.25 + ((i * 7) % 10) * 0.028);
  return (
    <Surface kind="paper">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 72,
          padding: '0 110px',
        }}
      >
        <div style={{ width: 640 }}>
          <div style={{ width: 640, height: 360, borderRadius: 16, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.2)' }}>
            <Img src={asset('deko_winning_old.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ marginTop: 18, fontSize: 24, fontWeight: 700, color: '#18181B' }}>
            How Smart People Keep Winning at Everything (No BS Guide)
          </div>
        </div>
        <RealtimeChart
          tooltipValue="40 views"
          bars={flatBars}
          localFrame={localFrame - Math.floor(durationFrames * 0.45)}
          width={620}
        />
      </div>
    </Surface>
  );
};

export const S13Ch2Repackage: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.64) {
    const spikeBars = Array.from({ length: 36 }, (_, i) =>
      i < 29 ? 0.1 + ((i * 5) % 6) * 0.015 : 0.35 + (i - 29) * 0.11
    );
    return (
      <Surface kind="paper">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 72,
            padding: '0 110px',
          }}
        >
          <div style={{ width: 640 }}>
            <div style={{ width: 640, height: 360, borderRadius: 16, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.22)' }}>
              <Img src={asset('deko_15_33mNNlz01-E.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ marginTop: 18, fontSize: 24, fontWeight: 700, color: '#18181B' }}>
              The Art of Winning at Anything (Even If You&apos;re Lost Right Now)
            </div>
          </div>
          <RealtimeChart
            tooltipValue="647 views"
            bars={spikeBars}
            localFrame={localFrame}
            width={620}
          />
        </div>
      </Surface>
    );
  }
  const viewsK = Math.round(interpolate(p, [0.66, 0.94], [92, 120], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <Surface kind="paper">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 840 }}>
          <div style={{ width: 840, height: 472, borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 75px rgba(0,0,0,0.25)' }}>
            <Img src={asset('deko_15_33mNNlz01-E.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ marginTop: 22, fontSize: 32, fontWeight: 700, color: '#111111' }}>
            The Art of Winning at Anything (Even If You&apos;re Lost Right Now)
          </div>
          <div style={{ marginTop: 8, fontSize: 22, color: '#71717A', fontVariantNumeric: 'tabular-nums' }}>
            Dekosophy &middot; <span style={{ color: COLORS.ink, fontWeight: 700 }}>{viewsK}K views</span> &middot; 6 days ago
          </div>
        </div>
      </div>
    </Surface>
  );
};

export const S14Ch2Scroll: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.48) {
    const scrollY = interpolate(p, [0, 0.48], [0, 340]);
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <YouTubePhone
            headerTitle="Home"
            scrollY={scrollY}
            scale={1.06}
            items={[
              { thumb: asset('deko_06_t0YRd3Agw_w.jpg'), title: 'The Worst Piece Principle', meta: 'Dekosophy · 48K views' },
              { thumb: asset('deko_15_33mNNlz01-E.jpg'), title: 'The Art of Winning at Anything', meta: 'Dekosophy · 1.4M views', highlight: true },
              { thumb: asset('deko_08_uivWPDxH8gU.jpg'), title: 'Why Some People Suddenly Become Exceptional', meta: 'Dekosophy · 89K views' },
              { thumb: asset('deko_14_XNSfJu-4cjQ.jpg'), title: 'Why Some People Suddenly Blow Up', meta: 'Dekosophy · 101K views' },
            ]}
          />
        </div>
      </Surface>
    );
  }
  return (
    <LessonCard
      lessonNum="02"
      headline="Stalling video? Change the title and thumbnail first."
      chapterLabel="CHAPTER 02 · REPACKAGE BEFORE YOU QUIT"
      localFrame={localFrame - Math.floor(durationFrames * 0.48)}
    />
  );
};

export const S15Ch2Creativity: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.25) {
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 48 }}>
            <Img src={asset('deko_08_uivWPDxH8gU.jpg')} style={{ width: 320, height: 180, borderRadius: 12, opacity: 0.45, objectFit: 'cover' }} />
            <Img src={asset('deko_05_3Tc2hB6O0ew.jpg')} style={{ width: 620, height: 348, borderRadius: 16, boxShadow: '0 30px 75px rgba(0,0,0,0.28)', objectFit: 'cover' }} />
            <Img src={asset('deko_14_XNSfJu-4cjQ.jpg')} style={{ width: 320, height: 180, borderRadius: 12, opacity: 0.45, objectFit: 'cover' }} />
          </div>
          <div style={{ fontSize: 38, fontWeight: 700, color: COLORS.ink }}>
            Never Run Out of Creative Ideas Again
          </div>
        </div>
      </Surface>
    );
  }
  if (p < 0.44) {
    // iOS App Store Card
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              width: 980,
              backgroundColor: '#FFFFFF',
              borderRadius: 28,
              padding: '32px 42px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 26px 70px rgba(0,0,0,0.14)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
              <Img
                src={asset('deko_05_3Tc2hB6O0ew.jpg')}
                style={{ width: 124, height: 124, borderRadius: 26, objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontSize: 30, fontWeight: 700, color: '#111111' }}>
                  Never Run Out of Creative Ideas Again
                </div>
                <div style={{ fontSize: 22, color: '#8E8E93', marginTop: 6 }}>Productivity</div>
              </div>
            </div>
            <div
              style={{
                backgroundColor: '#007AFF',
                color: '#FFFFFF',
                padding: '14px 38px',
                borderRadius: 28,
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              GET
            </div>
          </div>
        </div>
      </Surface>
    );
  }
  if (p < 0.62) {
    return (
      <Surface kind="paper">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#111111',
          }}
        >
          I Found the Unlimited Creativity&nbsp;<span style={{ color: COLORS.red }}>Glitch</span>
        </div>
      </Surface>
    );
  }
  if (p < 0.78) {
    const bars = Array.from({ length: 36 }, (_, i) => (i < 24 ? 0.25 + (i % 5) * 0.04 : 0.65 + (i % 4) * 0.08));
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <RealtimeChart
            tooltipValue="239 views"
            bars={bars}
            localFrame={localFrame - Math.floor(durationFrames * 0.62)}
            width={720}
          />
        </div>
      </Surface>
    );
  }
  return (
    <LessonCard
      lessonNum="03"
      headline="A discovery beats a promise."
      chapterLabel="CHAPTER 02 · REPACKAGE BEFORE YOU QUIT"
      localFrame={localFrame - Math.floor(durationFrames * 0.78)}
    />
  );
};

export const S16Ch2LuckThumb: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.35) {
    return (
      <Surface kind="dark">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 920, height: 518, borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 90px rgba(0,0,0,0.8)' }}>
            <Img src={asset('deko_14_XNSfJu-4cjQ.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </Surface>
    );
  }
  if (p < 0.8) {
    const words = ['SUBSCRIBERS', 'MONEY', 'FOLLOWERS', 'CRICKET RUNS', 'whatever'];
    const idx = Math.min(words.length - 1, Math.floor(((p - 0.35) / 0.45) * words.length));
    const word = words[idx];
    return (
      <Surface kind="dark">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 96 }}>
          <Img
            src={asset('deko_14_XNSfJu-4cjQ.jpg')}
            style={{ width: 620, height: 348, borderRadius: 16, objectFit: 'cover', boxShadow: '0 24px 65px rgba(0,0,0,0.75)' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 540 }}>
            <div style={{ fontSize: 78, fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
              0 &rarr; 100,000
            </div>
            <div
              style={{
                marginTop: 22,
                paddingTop: 18,
                borderTop: '2px solid rgba(255,255,255,0.18)',
                width: '100%',
                textAlign: 'center',
                fontSize: 44,
                fontWeight: 700,
                color: word === 'whatever' ? COLORS.yellowHighlight : word === 'SUBSCRIBERS' ? '#71717A' : '#FFFFFF',
                textDecoration: word === 'SUBSCRIBERS' ? 'line-through' : 'none',
                textDecorationColor: COLORS.redBright,
                letterSpacing: word === 'whatever' ? '0.02em' : '0.12em',
              }}
            >
              {word}
            </div>
          </div>
        </div>
      </Surface>
    );
  }
  return (
    <LessonCard
      lessonNum="04"
      headline="Let the viewer project their own goal."
      chapterLabel="CHAPTER 02 · REPACKAGE BEFORE YOU QUIT"
      localFrame={localFrame - Math.floor(durationFrames * 0.8)}
    />
  );
};

export const S17Ch2Bridge: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.56) {
    const titles = [
      'The Art of Winning at Anything',
      'The Art of Winning in Tech',
      'The Art of Winning in Business',
      'The Art of Winning in Ecommerce',
      'The Art of Winning in a GTA 5 Race',
    ];
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
          {titles.map((t, i) => (
            <div
              key={t}
              style={{
                fontSize: 48 - i * 3,
                fontWeight: 700,
                color: COLORS.ink,
                opacity: Math.max(0.28, 1 - i * 0.16),
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </Surface>
    );
  }
  return <ChapterMatBoard activeChapter={3} localFrame={localFrame - Math.floor(durationFrames * 0.56)} />;
};
