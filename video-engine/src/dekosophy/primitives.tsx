import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CHAPTERS, COLORS, FONTS, SurfaceKind } from './theme';

export const asset = (name: string) => staticFile(`dekosophy/assets/${name}`);

export const Surface: React.FC<{
  kind: SurfaceKind;
  children?: React.ReactNode;
}> = ({ kind, children }) => {
  if (kind === 'paper') {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 48%, ${COLORS.paperCenter} 0%, ${COLORS.paperEdge} 100%)`,
          fontFamily: FONTS.sans,
          color: COLORS.ink,
          overflow: 'hidden',
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === 'crimson') {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, ${COLORS.crimsonCenter} 0%, ${COLORS.crimsonEdge} 100%)`,
          fontFamily: FONTS.sans,
          color: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === 'mat') {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.matBase,
          backgroundImage: [
            `linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px)`,
            `linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)`,
            `linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px)`,
            `linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          ].join(','),
          backgroundSize: '80px 80px, 80px 80px, 20px 20px, 20px 20px',
          fontFamily: FONTS.sans,
          color: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        {/* Subtle cutting-mat radial vignette */}
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(6,24,15,0.62) 100%)',
            pointerEvents: 'none',
          }}
        />
        {children}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, #141418 0%, ${COLORS.dark} 75%)`,
        fontFamily: FONTS.sans,
        color: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const ChapterProgressBar: React.FC<{
  activeChapter: number; // 1..5, 0 to hide
  progressInChapter: number; // 0..1
  darkSurface?: boolean;
}> = ({ activeChapter, progressInChapter, darkSurface = true }) => {
  if (activeChapter < 1 || activeChapter > 5) return null;
  const ch = CHAPTERS[activeChapter - 1];
  const textCol = darkSurface ? 'rgba(255,255,255,0.72)' : 'rgba(20,20,20,0.45)';
  const trackCol = darkSurface ? 'rgba(255,255,255,0.18)' : 'rgba(20,20,20,0.12)';
  const fillCol = darkSurface ? 'rgba(255,255,255,0.88)' : 'rgba(20,20,20,0.58)';

  return (
    <div
      style={{
        position: 'absolute',
        left: 72,
        right: 72,
        bottom: 34,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '0.16em',
          color: textCol,
          textTransform: 'uppercase',
        }}
      >
        {ch.num} &middot; {ch.short}
      </div>
      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        {CHAPTERS.map((c, i) => {
          const idx = i + 1;
          const pct =
            idx < activeChapter
              ? 100
              : idx === activeChapter
              ? Math.max(0, Math.min(100, progressInChapter * 100))
              : 0;
          return (
            <div
              key={c.num}
              style={{
                flex: 1,
                height: 3,
                backgroundColor: trackCol,
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  backgroundColor: fillCol,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ChapterMatBoard: React.FC<{
  activeChapter: number; // 1..5
  localFrame: number;
  highlightAll?: number; // optional: how many strips highlighted (for recap)
  showStamp?: boolean;
}> = ({ activeChapter, localFrame, highlightAll, showStamp = true }) => {
  const { fps } = useVideoConfig();
  const tilts = [-1.4, 0.9, -0.8, 1.1, -0.6];
  const arrowProgress = spring({
    frame: Math.max(0, localFrame - 6),
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const hlProgress = spring({
    frame: Math.max(0, localFrame - 10),
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const activeIdx = Math.max(0, Math.min(4, activeChapter - 1));
  const rowTopBase = 215;
  const rowGap = 132;
  const targetY = rowTopBase + activeIdx * rowGap + 42;

  return (
    <Surface kind="mat">
      {showStamp && activeChapter >= 1 && activeChapter <= 5 && (
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 56,
            padding: '8px 18px',
            backgroundColor: '#1C221E',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#E5E7EB',
            fontFamily: FONTS.sans,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '0.16em',
            transform: 'rotate(-2deg)',
            boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
          }}
        >
          CHAPTER 0{activeChapter}
        </div>
      )}

      {/* Hand-drawn curved red arrow pointing to the active strip */}
      {activeChapter >= 1 && activeChapter <= 5 && !highlightAll && (
        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 15 }}
        >
          <path
            d={`M 260 ${targetY - 120} Q 340 ${targetY - 10} 515 ${targetY}`}
            fill="none"
            stroke="#E62432"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="450"
            strokeDashoffset={450 * (1 - arrowProgress)}
          />
          {arrowProgress > 0.7 && (
            <path
              d={`M 490 ${targetY - 18} L 520 ${targetY} L 492 ${targetY + 18}`}
              fill="none"
              stroke="#E62432"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={interpolate(arrowProgress, [0.7, 1], [0, 1])}
            />
          )}
        </svg>
      )}

      {/* 5 Paper Strips */}
      <div
        style={{
          position: 'absolute',
          left: 550,
          top: rowTopBase,
          display: 'flex',
          flexDirection: 'column',
          gap: 44,
        }}
      >
        {CHAPTERS.map((ch, idx) => {
          const isCurrent = idx === activeIdx;
          const isRevealed = highlightAll ? idx < highlightAll : idx <= activeIdx;
          const enter = spring({
            frame: Math.max(0, localFrame - idx * 3),
            fps,
            config: { damping: 16, stiffness: 120 },
          });
          const hlWidth = highlightAll
            ? idx < highlightAll
              ? 100
              : 0
            : isCurrent
            ? hlProgress * 100
            : 0;

          return (
            <div
              key={ch.num}
              style={{
                position: 'relative',
                backgroundColor: '#F5F4EE',
                padding: '18px 36px',
                minWidth: 740,
                width: 'fit-content',
                transform: `rotate(${tilts[idx]}deg) scale(${
                  isCurrent ? 1.03 : 0.98
                }) translateY(${(1 - enter) * 24}px)`,
                boxShadow: isCurrent
                  ? '0 22px 46px rgba(0,0,0,0.45)'
                  : '0 10px 24px rgba(0,0,0,0.3)',
                opacity: enter,
                filter: isRevealed ? 'none' : 'blur(4.5px)',
              }}
            >
              {/* Yellow highlighter sweep */}
              {hlWidth > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 20,
                    top: 14,
                    bottom: 14,
                    width: `calc(${hlWidth}% - 40px)`,
                    backgroundColor: COLORS.yellowHighlight,
                    opacity: 0.85,
                    borderRadius: 4,
                    zIndex: 0,
                  }}
                />
              )}
              <div
                style={{
                  position: 'relative',
                  zIndex: 1,
                  fontFamily: FONTS.hand,
                  fontSize: 46,
                  fontWeight: 700,
                  color: '#18181B',
                  letterSpacing: '0.03em',
                  lineHeight: 1.1,
                }}
              >
                {ch.num} &nbsp;{ch.full}
              </div>
            </div>
          );
        })}
      </div>
    </Surface>
  );
};

export const LessonCard: React.FC<{
  lessonNum: string;
  headline: string;
  chapterLabel: string;
  localFrame: number;
}> = ({ lessonNum, headline, chapterLabel, localFrame }) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 15, stiffness: 110 },
  });
  const lineW = spring({
    frame: Math.max(0, localFrame - 8),
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  return (
    <Surface kind="crimson">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 1140,
            minHeight: 460,
            backgroundColor: COLORS.cardBg,
            borderRadius: 16,
            padding: '74px 96px',
            boxShadow: '0 40px 100px rgba(0,0,0,0.52)',
            transform: `translateY(${(1 - enter) * 48}px) scale(${0.95 + enter * 0.05})`,
            opacity: enter,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Giant faint watermark number */}
          <div
            style={{
              position: 'absolute',
              right: 48,
              bottom: -24,
              fontFamily: FONTS.serif,
              fontSize: 320,
              fontWeight: 400,
              color: 'rgba(23,23,23,0.065)',
              lineHeight: 1,
              userSelect: 'none',
            }}
          >
            {lessonNum}
          </div>

          <div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: COLORS.red,
                textTransform: 'uppercase',
              }}
            >
              LESSON {lessonNum}
            </div>
            <div
              style={{
                marginTop: 12,
                width: `${lineW * 420}px`,
                height: 2.5,
                backgroundColor: COLORS.red,
                opacity: 0.85,
              }}
            />

            <div
              style={{
                marginTop: 36,
                maxWidth: 820,
                fontFamily: FONTS.serif,
                fontSize: 64,
                fontWeight: 400,
                lineHeight: 1.18,
                color: COLORS.ink,
                letterSpacing: '-0.015em',
              }}
            >
              {headline}
            </div>
          </div>

          <div
            style={{
              marginTop: 48,
              fontFamily: FONTS.sans,
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: '0.18em',
              color: '#888884',
              textTransform: 'uppercase',
            }}
          >
            {chapterLabel}
          </div>
        </div>
      </div>
    </Surface>
  );
};

export const RealtimeChart: React.FC<{
  headlineCount?: string;
  tooltipValue?: string;
  barColor?: string;
  bars: number[]; // 0..1 values (around 36-48 bars)
  localFrame: number;
  width?: number;
}> = ({
  headlineCount,
  tooltipValue,
  barColor = COLORS.ytBarBlue,
  bars,
  localFrame,
  width = 620,
}) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const maxIdx = bars.reduce((best, v, i, arr) => (v > arr[best] ? i : best), 0);

  return (
    <div
      style={{
        width,
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: '32px 34px 26px',
        boxShadow: '0 24px 64px rgba(0,0,0,0.12)',
        border: '1px solid rgba(0,0,0,0.06)',
        transform: `translateY(${(1 - enter) * 24}px)`,
        opacity: enter,
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 700, color: '#0F0F0F' }}>Realtime</div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginTop: 6,
          fontSize: 14,
          color: '#606060',
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#2BA640',
            display: 'inline-block',
          }}
        />
        Updating live
      </div>

      {headlineCount && (
        <div
          style={{
            marginTop: 18,
            fontSize: 44,
            fontWeight: 700,
            color: '#0F0F0F',
            letterSpacing: '-0.02em',
          }}
        >
          {headlineCount}
        </div>
      )}
      <div style={{ marginTop: 6, fontSize: 13, color: '#71717A' }}>
        Views &middot; Last 48 hours
      </div>

      <div
        style={{
          position: 'relative',
          marginTop: 22,
          height: 155,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 4,
          borderBottom: '1px solid #E5E7EB',
          paddingBottom: 2,
        }}
      >
        {tooltipValue && (
          <div
            style={{
              position: 'absolute',
              top: -6,
              left: `${Math.min(72, Math.max(10, (maxIdx / bars.length) * 100 - 8))}%`,
              backgroundColor: '#18181B',
              color: '#FFFFFF',
              padding: '8px 14px',
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 700,
              boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
              zIndex: 5,
            }}
          >
            {tooltipValue}
          </div>
        )}
        {bars.map((val, i) => {
          const barSpring = spring({
            frame: Math.max(0, localFrame - Math.floor(i * 0.45)),
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${Math.max(4, val * 100 * barSpring)}%`,
                backgroundColor: barColor,
                borderRadius: '2px 2px 0 0',
                opacity: i === maxIdx ? 1 : 0.84,
              }}
            />
          );
        })}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 8,
          fontSize: 12,
          color: '#9CA3AF',
        }}
      >
        <span>-48h</span>
        <span>Now</span>
      </div>
    </div>
  );
};

export const PolaroidCard: React.FC<{
  src: string;
  label?: string;
  width?: number;
  height?: number;
  rotate?: number;
  style?: React.CSSProperties;
}> = ({ src, label, width = 340, height = 215, rotate = 0, style }) => {
  return (
    <div
      style={{
        position: 'relative',
        width,
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
    >
      <div
        style={{
          width,
          height,
          backgroundColor: '#FFFFFF',
          padding: 8,
          borderRadius: 10,
          boxShadow: '0 22px 50px rgba(0,0,0,0.38)',
          overflow: 'hidden',
        }}
      >
        <Img
          src={src}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: 6,
          }}
        />
      </div>
      {label && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: -18,
            transform: `translateX(-50%) rotate(${-rotate * 0.6}deg)`,
            backgroundColor: '#F5F4EE',
            color: '#18181B',
            fontFamily: FONTS.hand,
            fontSize: 28,
            fontWeight: 700,
            padding: '4px 18px',
            boxShadow: '0 8px 18px rgba(0,0,0,0.3)',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

export const SubCounterDark: React.FC<{
  count: number;
  badge?: string;
  localFrame: number;
}> = ({ count, badge, localFrame }) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  return (
    <Surface kind="dark">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 38,
            transform: `scale(${0.92 + enter * 0.08})`,
            opacity: enter,
          }}
        >
          <Img
            src={asset('dekosophy_avatar.jpg')}
            style={{
              width: 140,
              height: 140,
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid rgba(255,255,255,0.18)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
            }}
          />
          <div>
            {badge && (
              <div
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: 6,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  fontSize: 15,
                  fontWeight: 600,
                  letterSpacing: '0.16em',
                  color: '#A1A1AA',
                  marginBottom: 10,
                }}
              >
                {badge}
              </div>
            )}
            <div
              style={{
                fontSize: 54,
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
              }}
            >
              Dekosophy
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 46,
                fontWeight: 500,
                color: '#E4E4E7',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {Math.round(count).toLocaleString()}{' '}
              <span style={{ color: '#71717A', fontWeight: 400 }}>subscribers</span>
            </div>
          </div>
        </div>
      </div>
    </Surface>
  );
};

export const PersonIcon: React.FC<{
  color: string;
  scale?: number;
  label?: string;
}> = ({ color, scale = 1, label }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      transform: `scale(${scale})`,
    }}
  >
    {label && (
      <div
        style={{
          fontFamily: FONTS.hand,
          fontSize: 28,
          color: '#FFFFFF',
          marginBottom: 4,
        }}
      >
        {label}
      </div>
    )}
    <svg width="46" height="92" viewBox="0 0 46 92">
      <circle cx="23" cy="18" r="13" fill={color} />
      <rect x="6" y="36" width="34" height="52" rx="17" fill={color} />
    </svg>
  </div>
);

export const YouTubePhone: React.FC<{
  headerTitle?: string;
  scrollY?: number;
  items: Array<{
    thumb: string;
    title: string;
    meta: string;
    highlight?: boolean;
  }>;
  scale?: number;
  style?: React.CSSProperties;
}> = ({ headerTitle = 'Dekosophy', scrollY = 0, items, scale = 1, style }) => {
  return (
    <div
      style={{
        width: 390,
        height: 780,
        borderRadius: 52,
        backgroundColor: '#0A0A0C',
        padding: 14,
        boxShadow: '0 40px 90px rgba(0,0,0,0.35), inset 0 0 0 3px #2A2A2E',
        transform: `scale(${scale})`,
        overflow: 'hidden',
        position: 'relative',
        ...style,
      }}
    >
      {/* Dynamic Island */}
      <div
        style={{
          position: 'absolute',
          top: 22,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 112,
          height: 26,
          borderRadius: 16,
          backgroundColor: '#000000',
          zIndex: 20,
        }}
      />
      {/* Inner screen */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 40,
          backgroundColor: '#0F0F0F',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            padding: '54px 20px 14px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            backgroundColor: '#0F0F0F',
            zIndex: 10,
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF' }}>
            {headerTitle}
          </div>
          <div
            style={{
              display: 'flex',
              gap: 18,
              marginTop: 10,
              fontSize: 13,
              color: '#9CA3AF',
            }}
          >
            <span>Home</span>
            <span style={{ color: '#FFFFFF', borderBottom: '2px solid #FFFFFF', paddingBottom: 4 }}>
              Videos
            </span>
            <span>Shorts</span>
            <span>Posts</span>
          </div>
        </div>

        {/* Feed list */}
        <div
          style={{
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            transform: `translateY(${-scrollY}px)`,
          }}
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                padding: item.highlight ? 6 : 0,
                borderRadius: 12,
                border: item.highlight ? '2px solid #E62432' : 'none',
                backgroundColor: item.highlight ? 'rgba(230,36,50,0.1)' : 'transparent',
              }}
            >
              <Img
                src={item.thumb}
                style={{
                  width: '100%',
                  height: 185,
                  objectFit: 'cover',
                  borderRadius: 10,
                }}
              />
              <div style={{ padding: '0 4px' }}>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: '#FFFFFF',
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </div>
                <div style={{ fontSize: 12, color: '#A1A1AA', marginTop: 4 }}>
                  {item.meta}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
