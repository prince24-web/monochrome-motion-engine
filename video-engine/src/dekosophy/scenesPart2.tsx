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
  PolaroidCard,
  SubCounterDark,
  Surface,
  YouTubePhone,
} from './primitives';
import { CHAPTERS, COLORS, FONTS } from './theme';
import { SceneProps } from './scenesPart1';

/* ---------------- CHAPTER 03: STEAL THE STRUCTURE (s18 - s22) ---------------- */

export const S18Ch3Versions: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const { fps } = useVideoConfig();
  const p = localFrame / Math.max(1, durationFrames);
  const items = [
    { label: 'in Tech', col: COLORS.red, thumb: 'ref_lattice_tech.jpg', ch: 'Lattice · 1.5M views', at: 0.14 },
    { label: 'in Business', col: COLORS.red, thumb: 'ref_business.jpg', ch: 'Christian Schuette · 83K views', at: 0.28 },
    { label: 'in Ecommerce', col: COLORS.red, thumb: 'ref_ecommerce.jpg', ch: 'Noah Haynes · 294K views', at: 0.42 },
    { label: 'in a GTA 5 Race', col: COLORS.gold, thumb: 'ref_gta5.jpg', ch: 'VeryNuclear Gaming · 80K views', at: 0.56 },
  ];

  const showTotal = p > 0.74;
  const totalCount = Math.round(
    interpolate(p, [0.74, 0.96], [2686593, 2900000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const activeIdx = items.reduce((acc, it, idx) => (p >= it.at ? idx : acc), -1);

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
          gap: 64,
        }}
      >
        {!showTotal ? (
          <div style={{ textAlign: 'center', fontFamily: FONTS.serif, fontSize: 78, lineHeight: 1.15 }}>
            <div style={{ color: COLORS.ink }}>The Art of Winning</div>
            <div style={{ color: activeIdx >= 0 ? items[activeIdx].col : '#71717A' }}>
              {activeIdx >= 0 ? items[activeIdx].label : 'at Anything'}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: FONTS.serif,
                fontSize: 108,
                color: COLORS.ink,
                fontVariantNumeric: 'tabular-nums',
                lineHeight: 1,
              }}
            >
              {totalCount.toLocaleString()}
            </div>
            <div style={{ fontFamily: FONTS.serifItalic, fontSize: 40, color: '#6B6B6B', marginTop: 8 }}>
              views, together
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: showTotal ? -60 : 32, alignItems: 'center' }}>
          {items.map((it, idx) => {
            if (p < it.at) return null;
            const enter = spring({
              frame: Math.max(0, localFrame - Math.floor(durationFrames * it.at)),
              fps,
              config: { damping: 16 },
            });
            return (
              <div
                key={it.label}
                style={{
                  width: 340,
                  transform: `scale(${0.86 + enter * 0.14}) rotate(${showTotal ? (idx - 1.5) * 4 : 0}deg)`,
                  opacity: enter,
                }}
              >
                <div
                  style={{
                    width: 340,
                    height: 190,
                    borderRadius: 12,
                    overflow: 'hidden',
                    boxShadow: '0 22px 48px rgba(0,0,0,0.24)',
                  }}
                >
                  <Img src={asset(it.thumb)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                {!showTotal && (
                  <div style={{ marginTop: 10, fontSize: 16, color: '#71717A', textAlign: 'center' }}>
                    {it.ch}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Surface>
  );
};

export const S19Ch3Lattice: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const { fps } = useVideoConfig();
  const p = localFrame / Math.max(1, durationFrames);

  if (p < 0.28) {
    // Dark YouTube search result for Lattice with red circle around 1.5M
    return (
      <Surface kind="dark">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ display: 'flex', gap: 36, width: 1380, alignItems: 'center' }}>
            <div style={{ width: 640, height: 360, borderRadius: 16, overflow: 'hidden', flexShrink: 0 }}>
              <Img src={asset('ref_lattice_tech.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 40, fontWeight: 700, color: '#FFFFFF' }}>
                The Art Of Winning In Tech
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 18, fontSize: 24, color: '#A1A1AA' }}>
                <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Lattice</span>
                <span
                  style={{
                    padding: '4px 16px',
                    borderRadius: 30,
                    border: `4px solid ${COLORS.redBright}`,
                    color: '#FFFFFF',
                    fontWeight: 700,
                  }}
                >
                  1.5M views
                </span>
                <span>&middot; 81.6K Subscribers</span>
              </div>
              <div style={{ marginTop: 22, fontSize: 20, color: '#71717A', lineHeight: 1.5 }}>
                Lattice explores how AI is reshaping the landscape of software engineering and changing the way we build...
              </div>
            </div>
          </div>
        </div>
      </Surface>
    );
  }

  if (p < 0.62) {
    // YouTube Description Box highlighting THUMBNAIL/TITLE CREDIT: DEKOSOPHY
    const hlW = spring({
      frame: Math.max(0, localFrame - Math.floor(durationFrames * 0.34)),
      fps,
      config: { damping: 16 },
    });
    return (
      <Surface kind="dark">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 34 }}>
          <div
            style={{
              width: 1180,
              backgroundColor: '#1E1E22',
              borderRadius: 20,
              padding: '40px 48px',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 30px 80px rgba(0,0,0,0.65)',
              fontSize: 22,
              lineHeight: 1.65,
              color: '#D4D4D8',
            }}
          >
            <div style={{ fontSize: 32, fontWeight: 700, color: '#FFFFFF', marginBottom: 12 }}>
              The Art Of Winning In Tech
            </div>
            <div style={{ color: '#A1A1AA', fontSize: 19, marginBottom: 22 }}>
              1,534,604 views &middot; Lattice &middot; 81.8K subscribers
            </div>
            <div style={{ position: 'relative', display: 'inline-block', padding: '4px 12px', marginBottom: 10 }}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: `${hlW * 100}%`,
                  backgroundColor: 'rgba(247,220,79,0.28)',
                  borderLeft: `4px solid ${COLORS.yellowHighlight}`,
                }}
              />
              <span style={{ position: 'relative', color: COLORS.yellowHighlight, fontWeight: 700, letterSpacing: '0.04em' }}>
                THUMBNAIL/TITLE CREDIT: DEKOSOPHY
              </span>
            </div>
            <div>
              Dekosophy had a great thumbnail/title and I thought it applied well to computer science, which is what this channel focuses on.
            </div>
          </div>

          {p > 0.48 && (
            <div style={{ fontFamily: FONTS.serifItalic, fontSize: 54, color: COLORS.redBright }}>
              most polite robbery ever
            </div>
          )}
        </div>
      </Surface>
    );
  }

  // Red line connecting Dekosophy's video back to a Blog post ("The Art of...")
  const arrowP = spring({
    frame: Math.max(0, localFrame - Math.floor(durationFrames * 0.66)),
    fps,
    config: { damping: 16 },
  });
  return (
    <Surface kind="paper">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 44 }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 52, color: COLORS.ink }}>
          can&apos;t even be mad — I did it first
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 60 }}>
          <div style={{ width: 520, height: 292, borderRadius: 14, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.22)' }}>
            <Img src={asset('deko_15_33mNNlz01-E.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <svg width="210" height="80" viewBox="0 0 210 80">
            <path
              d="M 10 45 Q 105 10 195 45"
              fill="none"
              stroke={COLORS.red}
              strokeWidth="5"
              strokeDasharray="240"
              strokeDashoffset={240 * (1 - arrowP)}
            />
            <path
              d="M 178 32 L 198 45 L 176 56"
              fill="none"
              stroke={COLORS.red}
              strokeWidth="5"
              opacity={arrowP}
            />
          </svg>

          {/* Blog Card */}
          <div
            style={{
              width: 460,
              height: 310,
              backgroundColor: '#FFFFFF',
              borderRadius: 14,
              padding: '34px 36px',
              boxShadow: '0 24px 60px rgba(0,0,0,0.14)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: '#9CA3AF' }}>BLOG</div>
            <div style={{ fontSize: 40, fontWeight: 800, color: '#111111' }}>
              <span style={{ backgroundColor: COLORS.yellowHighlight, padding: '2px 8px' }}>The Art of ...</span>
            </div>
            <div style={{ fontSize: 15, color: '#9CA3AF' }}>6 min read</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
              <div style={{ height: 10, width: '92%', backgroundColor: '#E5E7EB', borderRadius: 4 }} />
              <div style={{ height: 10, width: '84%', backgroundColor: '#E5E7EB', borderRadius: 4 }} />
              <div style={{ height: 10, width: '76%', backgroundColor: '#E5E7EB', borderRadius: 4 }} />
            </div>
          </div>
        </div>
      </div>
    </Surface>
  );
};

export const S20Ch3Ludwig: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const { fps } = useVideoConfig();
  const p = localFrame / Math.max(1, durationFrames);

  if (p < 0.42) {
    return (
      <Surface kind="dark">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
          <div style={{ width: 960, height: 540, borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 90px rgba(0,0,0,0.75)' }}>
            <Img src={asset('ref_office_theme.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ width: 960 }}>
            <div style={{ fontSize: 34, fontWeight: 700, color: '#FFFFFF' }}>
              How I Accidentally Wrote The Office Theme Song
            </div>
            <div style={{ fontSize: 22, color: '#9CA3AF', marginTop: 6 }}>22M views</div>
          </div>
        </div>
      </Surface>
    );
  }

  const showList = p > 0.7;
  const listEnter = spring({
    frame: Math.max(0, localFrame - Math.floor(durationFrames * 0.7)),
    fps,
    config: { damping: 16 },
  });
  const ludwigList = [
    { t: 'How I Accidentally Won a Pokemon Tournament', v: '3.9M views' },
    { t: 'How I Accidentally Became the Biggest Streamer of All Time', v: '5.5M views' },
    { t: 'How I Accidentally Won a Speedrun Tournament', v: '3.1M views' },
    { t: 'How I Accidentally Beat League of Legends', v: '3.7M views' },
    { t: 'How I Accidentally Became a Chinese Movie Star', v: '1.7M views' },
  ];

  return (
    <Surface kind="dark">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 54,
          padding: '0 90px',
        }}
      >
        <div style={{ width: showList ? 820 : 960 }}>
          <div style={{ width: '100%', height: showList ? 460 : 540, borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 90px rgba(0,0,0,0.75)' }}>
            <Img src={asset('ref_ludwig_chess.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ marginTop: 22, fontSize: 34, fontWeight: 700, color: '#FFFFFF' }}>
            How I Accidentally Won a Chess Tournament
          </div>
          <div style={{ marginTop: 6, fontSize: 22, color: '#9CA3AF' }}>Ludwig &middot; 5M views</div>
        </div>

        {showList && (
          <div
            style={{
              width: 560,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              opacity: listEnter,
              transform: `translateX(${(1 - listEnter) * 40}px)`,
            }}
          >
            {ludwigList.map((item) => (
              <div
                key={item.t}
                style={{
                  backgroundColor: '#18181B',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  padding: '16px 22px',
                }}
              >
                <div style={{ fontSize: 19, fontWeight: 600, color: '#FFFFFF' }}>{item.t}</div>
                <div style={{ fontSize: 15, color: '#A1A1AA', marginTop: 4 }}>Ludwig &middot; {item.v}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Surface>
  );
};

export const S21Ch3Lesson: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.42) {
    return (
      <Surface kind="crimson">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
          <div style={{ fontFamily: FONTS.serif, fontSize: 42, color: 'rgba(255,255,255,0.65)' }}>
            a title like that works in any topic
          </div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 42, color: 'rgba(255,255,255,0.85)' }}>
            because everyone wants the same things
          </div>
          <div style={{ marginTop: 30, fontFamily: FONTS.serif, fontSize: 82, lineHeight: 1.15, textAlign: 'center' }}>
            <div style={{ color: p > 0.18 ? '#FFFFFF' : 'rgba(255,255,255,0.2)' }}>to win</div>
            <div style={{ color: p > 0.27 ? '#FFFFFF' : 'rgba(255,255,255,0.2)' }}>to get lucky</div>
            <div style={{ color: p > 0.34 ? COLORS.yellowHighlight : 'rgba(255,255,255,0.2)' }}>to stand out</div>
          </div>
        </div>
      </Surface>
    );
  }
  if (p < 0.65) {
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 80 }}>
          <PolaroidCard src={asset('photo_zuckerberg.jpg')} label="a presentation" width={480} height={300} rotate={-3} />
          <PolaroidCard src={asset('photo_shark_tank.jpg')} label="a pitch" width={480} height={300} rotate={3} />
        </div>
      </Surface>
    );
  }
  return (
    <LessonCard
      lessonNum="05"
      headline="Steal the structure, never the original idea."
      chapterLabel="CHAPTER 03 · STEAL THE STRUCTURE"
      localFrame={localFrame - Math.floor(durationFrames * 0.65)}
    />
  );
};

export const S22Ch3Bridge: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.56) {
    return (
      <Surface kind="dark">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 60, fontFamily: FONTS.serif, fontSize: 108 }}>
            <span style={{ color: '#FFFFFF' }}>clicks</span>
            <div style={{ width: 220, height: 2, backgroundColor: 'rgba(255,255,255,0.25)' }} />
            <span style={{ color: COLORS.redBright }}>growth</span>
          </div>
          <div style={{ fontFamily: FONTS.serifItalic, fontSize: 36, color: '#A1A1AA' }}>
            two very different things
          </div>
        </div>
      </Surface>
    );
  }
  return <ChapterMatBoard activeChapter={4} localFrame={localFrame - Math.floor(durationFrames * 0.56)} />;
};

/* ---------------- CHAPTER 04: SURVIVE THE QUIET (s23 - s27) ---------------- */

export const S23Ch4Fluke: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  const scrollY = interpolate(p, [0, 0.85], [0, 320], { extrapolateRight: 'clamp' });
  return (
    <Surface kind="paper">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <YouTubePhone
          headerTitle="Dekosophy"
          scrollY={scrollY}
          scale={1.06}
          items={[
            { thumb: asset('deko_12_sttGAQOwK48.jpg'), title: 'The Lindy Effect: Choosing Skills That Last', meta: 'Dekosophy · 3.8K views · 1 day ago' },
            { thumb: asset('deko_13_YqBW4W1AuF4.jpg'), title: 'Why Most People Stay Average Their Entire Lives', meta: 'Dekosophy · 4.2K views · 1 week ago' },
            { thumb: asset('deko_14_XNSfJu-4cjQ.jpg'), title: 'Why Some People Suddenly Blow Up', meta: 'Dekosophy · 101K views · 2 weeks ago', highlight: true },
            { thumb: asset('deko_15_33mNNlz01-E.jpg'), title: 'The Art of Winning at Anything', meta: 'Dekosophy · 1.4M views · 1 month ago' },
          ]}
        />
      </div>
    </Surface>
  );
};

export const S24Ch4Todd: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.42) {
    return (
      <Surface kind="dark">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
          <div style={{ position: 'relative', width: 1040, height: 560, borderRadius: 20, overflow: 'hidden', boxShadow: '0 30px 90px rgba(0,0,0,0.8)' }}>
            <Img src={asset('ref_todd_beaupre.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: 34,
                transform: 'translateX(-50%)',
                textAlign: 'center',
                width: '80%',
              }}
            >
              <div style={{ fontSize: 40, fontWeight: 700, color: '#FFFFFF', textShadow: '0 4px 16px rgba(0,0,0,0.8)' }}>
                Inside YouTube
              </div>
              <div
                style={{
                  display: 'inline-block',
                  marginTop: 8,
                  backgroundColor: '#E11D48',
                  color: '#FFFFFF',
                  padding: '6px 26px',
                  borderRadius: 8,
                  fontSize: 38,
                  fontWeight: 800,
                }}
              >
                The Algorithm 2026
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: '#F5F4EE',
              color: '#18181B',
              fontFamily: FONTS.hand,
              fontSize: 36,
              fontWeight: 700,
              padding: '6px 28px',
              transform: 'rotate(-1.5deg)',
            }}
          >
            Todd Beaupr&eacute; &middot; Growth &amp; Discovery at YouTube
          </div>
        </div>
      </Surface>
    );
  }

  return (
    <Surface kind="paper">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 110 }}>
        <YouTubePhone
          headerTitle="Subscriptions"
          scrollY={interpolate(p, [0.42, 1], [0, 260])}
          scale={1.0}
          items={[
            { thumb: asset('deko_14_XNSfJu-4cjQ.jpg'), title: 'Why Some People Suddenly Blow Up', meta: 'Dekosophy · 101K views' },
            { thumb: asset('ref_ludwig_chess.jpg'), title: 'How I Accidentally Won a Chess Tournament', meta: 'Ludwig · 5M views' },
            { thumb: asset('deko_15_33mNNlz01-E.jpg'), title: 'The Art of Winning at Anything', meta: 'Dekosophy · 1.4M views' },
          ]}
        />
        <div style={{ textAlign: 'center', maxWidth: 620 }}>
          <div style={{ fontFamily: FONTS.serif, fontSize: 168, color: COLORS.ink, lineHeight: 0.95 }}>
            90%
          </div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 44, color: COLORS.ink, marginTop: 14 }}>
            of your uploads, <span style={{ color: COLORS.red }}>skipped</span>
          </div>
          <div style={{ fontFamily: FONTS.serifItalic, fontSize: 32, color: '#71717A', marginTop: 10 }}>
            even the good ones
          </div>
        </div>
      </div>
    </Surface>
  );
};

export const S25Ch4Home: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.54) {
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 72 }}>
          <YouTubePhone
            headerTitle="Home"
            scale={0.94}
            items={[
              { thumb: asset('ref_office_theme.jpg'), title: 'How I Accidentally Wrote The Office Theme Song', meta: '22M views' },
              { thumb: asset('deko_15_33mNNlz01-E.jpg'), title: 'The Art of Winning at Anything', meta: 'Dekosophy · 1.4M views', highlight: true },
              { thumb: asset('ref_lattice_tech.jpg'), title: 'The Art Of Winning In Tech', meta: 'Lattice · 1.5M views' },
            ]}
          />
          <YouTubePhone
            headerTitle="Up Next"
            scale={0.94}
            items={[
              { thumb: asset('ref_ludwig_chess.jpg'), title: 'How I Accidentally Won a Chess Tournament', meta: 'Ludwig · 5M views' },
              { thumb: asset('deko_15_33mNNlz01-E.jpg'), title: 'The Art of Winning at Anything', meta: 'Dekosophy · 1.4M views', highlight: true },
              { thumb: asset('ref_ecommerce.jpg'), title: 'The Art of Winning in Ecommerce', meta: 'Noah Haynes · 294K views' },
            ]}
          />
        </div>
      </Surface>
    );
  }
  return (
    <LessonCard
      lessonNum="06"
      headline="One quiet video says nothing."
      chapterLabel="CHAPTER 04 · SURVIVE THE QUIET"
      localFrame={localFrame - Math.floor(durationFrames * 0.54)}
    />
  );
};

export const S26Ch4Vidiq: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);

  if (p < 0.16) {
    // Upload dialog box
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              width: 820,
              height: 480,
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              boxShadow: '0 28px 75px rgba(0,0,0,0.14)',
              padding: 36,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 700, borderBottom: '1px solid #E5E7EB', paddingBottom: 18 }}>
              Upload videos
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  backgroundColor: '#F4F4F5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 48,
                  color: '#71717A',
                }}
              >
                &#8679;
              </div>
              <div style={{ fontSize: 20, color: '#52525B' }}>Drag and drop video files to upload</div>
              <div
                style={{
                  backgroundColor: '#0F0F0F',
                  color: '#FFFFFF',
                  padding: '12px 28px',
                  borderRadius: 8,
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                SELECT FILES
              </div>
            </div>
            <div />
          </div>
        </div>
      </Surface>
    );
  }

  if (p < 0.34) {
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 34px)', gap: 18 }}>
            {Array.from({ length: 60 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  backgroundColor: i === 29 ? COLORS.redBright : '#D4D4D8',
                  transform: i === 29 ? 'scale(1.4)' : 'scale(1)',
                }}
              />
            ))}
          </div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 56, color: COLORS.red, marginTop: 18 }}>
            33 million small channels
          </div>
        </div>
      </Surface>
    );
  }

  const showCompare = p > 0.64;
  // Deterministic 1-in-3 red dots for 52+ uploads grid (18x18 = 324 dots)
  const dots = Array.from({ length: 256 }, (_, i) => i);

  return (
    <Surface kind="paper">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 150 }}>
        {/* Left grid: very few uploads (0.2%) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
          <div style={{ fontFamily: FONTS.serif, fontSize: 38, color: COLORS.ink }}>very few uploads</div>
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(16, 18px)', gap: 8 }}>
            {dots.map((i) => (
              <div
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: i === 42 ? COLORS.redBright : '#C4C4C0',
                  boxShadow: i === 42 ? `0 0 0 8px rgba(230,36,50,0.22)` : 'none',
                }}
              />
            ))}
            <div
              style={{
                position: 'absolute',
                top: 12,
                right: -90,
                fontFamily: FONTS.hand,
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.red,
              }}
            >
              1,000 subs
            </div>
          </div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 64, color: COLORS.red }}>
            0.2% <span style={{ color: COLORS.ink, fontSize: 44 }}>chance</span>
          </div>
        </div>

        {/* Right grid: 52+ uploads (1 in 3) */}
        {showCompare && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
            <div style={{ fontFamily: FONTS.serif, fontSize: 38, color: COLORS.ink }}>52+ uploads</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(16, 18px)', gap: 8 }}>
              {dots.map((i) => {
                const isRed = i > 112 && (i * 17 + 7) % 3 === 0;
                return (
                  <div
                    key={i}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: isRed ? COLORS.redBright : '#C4C4C0',
                    }}
                  />
                );
              })}
            </div>
            <div style={{ fontFamily: FONTS.serif, fontSize: 64, color: COLORS.red }}>
              1 in 3 <span style={{ color: COLORS.ink, fontSize: 44 }}>chance</span>
            </div>
          </div>
        )}
      </div>
    </Surface>
  );
};

export const S27Ch4Risk: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.24) {
    return (
      <LessonCard
        lessonNum="07"
        headline="Early on, repetition beats results."
        chapterLabel="CHAPTER 04 · SURVIVE THE QUIET"
        localFrame={localFrame}
      />
    );
  }
  if (p < 0.62) {
    // The Worst Piece Principle + audio waveform
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36 }}>
          <div
            style={{
              width: 720,
              height: 405,
              borderRadius: 18,
              border: '8px solid #FFFFFF',
              overflow: 'hidden',
              boxShadow: '0 28px 70px rgba(0,0,0,0.22)',
            }}
          >
            <Img src={asset('deko_06_t0YRd3Agw_w.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 54, color: COLORS.ink }}>
            The <span style={{ color: COLORS.red }}>Worst</span> Piece Principle
          </div>
          {/* Animated Waveform */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, height: 64 }}>
            {Array.from({ length: 42 }).map((_, i) => {
              const h = 14 + Math.abs(Math.sin(localFrame * 0.22 + i * 0.55)) * 46;
              return (
                <div
                  key={i}
                  style={{
                    width: 6,
                    height: h,
                    borderRadius: 4,
                    backgroundColor: i % 5 === 0 ? COLORS.red : '#71717A',
                  }}
                />
              );
            })}
          </div>
        </div>
      </Surface>
    );
  }
  if (p < 0.82) {
    // Old videos quietly ticking up
    const charismaViews = Math.round(interpolate(p, [0.62, 0.82], [531110, 531148]));
    const winViews = Math.round(interpolate(p, [0.62, 0.82], [1400196, 1400244]));
    return (
      <Surface kind="dark">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 38 }}>
          {[
            { thumb: 'deko_15_33mNNlz01-E.jpg', title: 'The Art of Winning at Anything', views: winViews },
            { thumb: 'deko_charisma.jpg', title: 'How to Be Charismatic', views: charismaViews },
          ].map((v) => (
            <div
              key={v.title}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 34,
                width: 960,
                backgroundColor: '#161619',
                padding: 22,
                borderRadius: 18,
              }}
            >
              <Img src={asset(v.thumb)} style={{ width: 320, height: 180, borderRadius: 12, objectFit: 'cover' }} />
              <div>
                <div style={{ fontSize: 30, fontWeight: 700, color: '#FFFFFF' }}>{v.title}</div>
                <div style={{ fontSize: 28, color: COLORS.redBright, fontWeight: 600, marginTop: 10, fontVariantNumeric: 'tabular-nums' }}>
                  {v.views.toLocaleString()} views
                </div>
              </div>
            </div>
          ))}
        </div>
      </Surface>
    );
  }
  return <ChapterMatBoard activeChapter={5} localFrame={localFrame - Math.floor(durationFrames * 0.82)} />;
};

/* ---------------- CHAPTER 05: LET TIME WORK (s28 - s30) ---------------- */

export const S28Ch5Charisma: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  const charismaV = Math.round(
    p < 0.55
      ? interpolate(p, [0, 0.55], [2141, 2273])
      : interpolate(p, [0.55, 0.95], [2273, 531000], { extrapolateRight: 'clamp' })
  );
  const winV = Math.round(interpolate(p, [0.15, 0.85], [0, 578000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  return (
    <Surface kind="paper">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 110 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 540, height: 304, borderRadius: 16, border: '6px solid #FFFFFF', overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.2)' }}>
            <Img src={asset('deko_charisma.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ marginTop: 22, fontSize: 34, fontWeight: 700, color: p > 0.55 ? COLORS.red : COLORS.ink, fontVariantNumeric: 'tabular-nums' }}>
            {charismaV.toLocaleString()} views
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 540, height: 304, borderRadius: 16, border: '6px solid #FFFFFF', overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.2)' }}>
            <Img src={asset('deko_15_33mNNlz01-E.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ marginTop: 22, fontSize: 34, fontWeight: 700, color: COLORS.ink, fontVariantNumeric: 'tabular-nums' }}>
            {winV.toLocaleString()} views
          </div>
        </div>
      </div>
    </Surface>
  );
};

export const S29Ch5WinningTime: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  const showToday = p > 0.42;
  const showBracket = p > 0.68;

  return (
    <Surface kind="paper">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 48 }}>
        <div style={{ width: 780, height: 438, borderRadius: 16, border: '8px solid #FFFFFF', overflow: 'hidden', boxShadow: '0 30px 75px rgba(0,0,0,0.24)' }}>
          <Img src={asset('deko_15_33mNNlz01-E.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ position: 'relative', height: 420, width: 420, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '14px 0' }}>
          <div style={{ opacity: showToday ? 1 : 0, fontFamily: FONTS.hand, fontSize: 44, fontWeight: 700, color: COLORS.ink }}>
            1.4M &middot; today
          </div>
          <div style={{ fontFamily: FONTS.hand, fontSize: 44, fontWeight: 700, color: '#52525B', marginBottom: 140 }}>
            578K &middot; first month
          </div>
          {showBracket && (
            <div
              style={{
                position: 'absolute',
                right: 30,
                top: 24,
                height: 210,
                borderRight: `4px solid ${COLORS.red}`,
                borderTop: `4px solid ${COLORS.red}`,
                borderBottom: `4px solid ${COLORS.red}`,
                width: 24,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 38,
                  top: '50%',
                  transform: 'translateY(-50%) rotate(-90deg)',
                  fontFamily: FONTS.hand,
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.red,
                  whiteSpace: 'nowrap',
                }}
              >
                months later
              </div>
            </div>
          )}
        </div>
      </div>
    </Surface>
  );
};

export const S30Ch5Nineteen: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.44) {
    const tallies = Math.min(19, Math.floor(interpolate(p, [0.05, 0.38], [1, 19], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
    const fullGroups = Math.floor(tallies / 5);
    const rem = tallies % 5;
    return (
      <Surface kind="mat">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 110 }}>
          <YouTubePhone
            headerTitle="Home"
            scrollY={interpolate(p, [0, 0.44], [0, 420])}
            scale={0.96}
            items={[
              { thumb: asset('ref_gta5.jpg'), title: 'The Art of Winning in a GTA 5 Race', meta: 'VeryNuclear Gaming' },
              { thumb: asset('deko_05_3Tc2hB6O0ew.jpg'), title: 'I Found the Unlimited Creativity Glitch', meta: 'Dekosophy', highlight: true },
              { thumb: asset('ref_ludwig_chess.jpg'), title: 'How I Accidentally Won a Chess Tournament', meta: 'Ludwig' },
              { thumb: asset('deko_15_33mNNlz01-E.jpg'), title: 'The Art of Winning at Anything', meta: 'Dekosophy' },
            ]}
          />
          {/* White Tally Note */}
          <div
            style={{
              width: 620,
              height: 440,
              backgroundColor: '#F9F8F4',
              borderRadius: 10,
              padding: '44px 48px',
              transform: 'rotate(1.5deg)',
              boxShadow: '0 28px 70px rgba(0,0,0,0.45)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ fontFamily: FONTS.hand, fontSize: 42, color: '#27272A' }}>
              times shown to one viewer
            </div>
            <div style={{ display: 'flex', gap: 38, alignItems: 'center' }}>
              {Array.from({ length: fullGroups }).map((_, g) => (
                <svg key={g} width="78" height="84" viewBox="0 0 78 84">
                  <line x1="12" y1="8" x2="10" y2="76" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
                  <line x1="28" y1="8" x2="26" y2="76" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
                  <line x1="44" y1="8" x2="42" y2="76" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
                  <line x1="60" y1="8" x2="58" y2="76" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
                  <line x1="4" y1="68" x2="72" y2="18" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
                </svg>
              ))}
              {rem > 0 && (
                <svg width="78" height="84" viewBox="0 0 78 84">
                  {Array.from({ length: rem }).map((_, r) => (
                    <line
                      key={r}
                      x1={12 + r * 16}
                      y1="8"
                      x2={10 + r * 16}
                      y2="76"
                      stroke="#18181B"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  ))}
                </svg>
              )}
            </div>
            <div
              style={{
                border: `4px solid ${COLORS.red}`,
                color: COLORS.red,
                fontFamily: FONTS.hand,
                fontSize: 54,
                fontWeight: 700,
                padding: '2px 24px',
                borderRadius: 8,
                opacity: tallies >= 19 ? 1 : 0.2,
              }}
            >
              {tallies}
            </div>
          </div>
        </div>
      </Surface>
    );
  }

  if (p < 0.7) {
    return (
      <LessonCard
        lessonNum="08"
        headline="Old videos don't die. They wait."
        chapterLabel="CHAPTER 05 · LET TIME WORK"
        localFrame={localFrame - Math.floor(durationFrames * 0.44)}
      />
    );
  }

  // An Essay / A Project / Reputation -> you
  return (
    <Surface kind="paper">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 90 }}>
        <div style={{ display: 'flex', gap: 72, alignItems: 'center' }}>
          <div style={{ width: 280, height: 320, backgroundColor: '#FFFFFF', padding: 30, borderRadius: 8, boxShadow: '0 22px 50px rgba(0,0,0,0.12)', transform: 'rotate(-3deg)' }}>
            <div style={{ fontFamily: FONTS.serif, fontSize: 28, marginBottom: 20 }}>An Essay</div>
            {[0, 1, 2, 3, 4].map((l) => (
              <div key={l} style={{ height: 8, width: `${88 - l * 6}%`, backgroundColor: '#E5E7EB', borderRadius: 4, marginBottom: 12 }} />
            ))}
          </div>
          <div style={{ width: 320, height: 240, backgroundColor: '#1E293B', color: '#FFFFFF', padding: 30, borderRadius: 8, boxShadow: '0 22px 50px rgba(0,0,0,0.2)', transform: 'rotate(2deg)' }}>
            <div style={{ fontSize: 18, letterSpacing: '0.16em', color: '#94A3B8' }}>A PROJECT</div>
          </div>
          <div style={{ width: 280, height: 320, backgroundColor: '#FFFFFF', padding: 30, borderRadius: 8, boxShadow: '0 22px 50px rgba(0,0,0,0.12)', transform: 'rotate(3deg)' }}>
            <div style={{ fontFamily: FONTS.serif, fontSize: 28, marginBottom: 20 }}>Reputation</div>
            {[0, 1, 2, 3].map((l) => (
              <div key={l} style={{ height: 8, width: `${86 - l * 5}%`, backgroundColor: '#E5E7EB', borderRadius: 4, marginBottom: 12 }} />
            ))}
          </div>
        </div>
        <div style={{ fontFamily: FONTS.serifItalic, fontSize: 48, color: COLORS.red }}>you</div>
      </div>
    </Surface>
  );
};

/* ---------------- OUTRO (s31 - s33) ---------------- */

export const S31OutroRecap: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.2) {
    // Full wall of Dekosophy thumbnails on green mat
    const wall = [
      'deko_00_3xtu4cKYdHc.jpg', 'deko_01_jJlhwhwmfd8.jpg', 'deko_02_4BxNHiwqUAY.jpg', 'deko_03_dRPsn77er00.jpg',
      'deko_05_3Tc2hB6O0ew.jpg', 'deko_06_t0YRd3Agw_w.jpg', 'deko_07_YwRfpCyZoZk.jpg', 'deko_08_uivWPDxH8gU.jpg',
      'deko_09_ZFDXfEwi09Q.jpg', 'deko_10_t7osUrTurIY.jpg', 'deko_11_dap2O7RdLAI.jpg', 'deko_12_sttGAQOwK48.jpg',
      'deko_13_YqBW4W1AuF4.jpg', 'deko_14_XNSfJu-4cjQ.jpg', 'deko_15_33mNNlz01-E.jpg', 'deko_charisma.jpg',
    ];
    return (
      <Surface kind="mat">
        <div
          style={{
            position: 'absolute',
            inset: 60,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 24,
            transform: `scale(${1 + p * 0.6})`,
          }}
        >
          {wall.map((w) => (
            <div key={w} style={{ borderRadius: 12, border: '5px solid #FFFFFF', overflow: 'hidden', boxShadow: '0 16px 36px rgba(0,0,0,0.4)' }}>
              <Img src={asset(w)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>
      </Surface>
    );
  }

  const hlCount = Math.min(5, Math.max(1, Math.ceil(((p - 0.2) / 0.8) * 5)));
  const recapThumbs = [
    'deko_15_33mNNlz01-E.jpg',
    'deko_14_XNSfJu-4cjQ.jpg',
    'ref_lattice_tech.jpg',
    'deko_13_YqBW4W1AuF4.jpg',
    'deko_charisma.jpg',
  ];

  return (
    <Surface kind="mat">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 120px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 38 }}>
          {CHAPTERS.map((ch, idx) => {
            const active = idx < hlCount;
            return (
              <div
                key={ch.num}
                style={{
                  position: 'relative',
                  backgroundColor: '#F5F4EE',
                  padding: '16px 34px',
                  minWidth: 740,
                  transform: `rotate(${idx % 2 === 0 ? -1.1 : 0.9}deg)`,
                  boxShadow: '0 18px 40px rgba(0,0,0,0.4)',
                }}
              >
                {active && (
                  <div
                    style={{
                      position: 'absolute',
                      left: 18,
                      top: 12,
                      bottom: 12,
                      right: 18,
                      backgroundColor: COLORS.yellowHighlight,
                      opacity: 0.85,
                      borderRadius: 4,
                    }}
                  />
                )}
                <div style={{ position: 'relative', fontFamily: FONTS.hand, fontSize: 44, fontWeight: 700, color: '#18181B' }}>
                  {ch.num} &nbsp;{ch.full}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {recapThumbs.slice(0, hlCount).map((t, idx) => (
            <div
              key={t}
              style={{
                width: 320,
                height: 168,
                borderRadius: 12,
                border: '5px solid #FFFFFF',
                overflow: 'hidden',
                transform: `rotate(${idx % 2 === 0 ? 3 : -3}deg)`,
                boxShadow: '0 20px 44px rgba(0,0,0,0.45)',
              }}
            >
              <Img src={asset(t)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>
      </div>
    </Surface>
  );
};

export const S32OutroFleming: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  const show1 = p > 0.05;
  const show2 = p > 0.2;
  const show3 = p > 0.34;
  const showThumb1 = p > 0.48;
  const showThumb2 = p > 0.64;
  const showSystem = p > 0.8;

  return (
    <Surface kind="mat">
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            width: 1240,
            height: 780,
            backgroundColor: '#F8F7F2',
            borderRadius: 6,
            padding: '72px 92px',
            boxShadow: '0 36px 90px rgba(0,0,0,0.52)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: COLORS.ink,
          }}
        >
          <div>
            <div style={{ fontFamily: FONTS.serifItalic, fontSize: 28, color: '#71717A', marginBottom: 38 }}>
              Ian Fleming, Goldfinger (1959)
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28, fontFamily: FONTS.serif, fontSize: 48 }}>
              <div style={{ opacity: show1 ? 1 : 0 }}>
                <span style={{ color: COLORS.red, fontStyle: 'italic', marginRight: 28 }}>I</span>
                Once is happenstance.
              </div>
              <div style={{ opacity: show2 ? 1 : 0 }}>
                <span style={{ color: COLORS.red, fontStyle: 'italic', marginRight: 20 }}>II</span>
                Twice is coincidence.
              </div>
              <div style={{ opacity: show3 ? 1 : 0, position: 'relative', display: 'inline-block' }}>
                <span style={{ color: COLORS.red, fontStyle: 'italic', marginRight: 12 }}>III</span>
                The third time it&apos;s{' '}
                <span style={{ textDecoration: showSystem ? 'line-through' : 'none', textDecorationColor: COLORS.red }}>
                  enemy action.
                </span>
                {showSystem && (
                  <span style={{ marginLeft: 18, fontFamily: FONTS.hand, fontSize: 58, color: COLORS.red, fontWeight: 700 }}>
                    a system.
                  </span>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 42, alignItems: 'center' }}>
            {showThumb1 && (
              <div style={{ textAlign: 'center' }}>
                <Img src={asset('deko_15_33mNNlz01-E.jpg')} style={{ width: 280, height: 158, borderRadius: 10, objectFit: 'cover', boxShadow: '0 14px 30px rgba(0,0,0,0.22)' }} />
                <div style={{ fontFamily: FONTS.hand, fontSize: 34, color: COLORS.red, marginTop: 8 }}>luck?</div>
              </div>
            )}
            {showThumb2 && (
              <div style={{ textAlign: 'center' }}>
                <Img src={asset('deko_14_XNSfJu-4cjQ.jpg')} style={{ width: 280, height: 158, borderRadius: 10, objectFit: 'cover', boxShadow: '0 14px 30px rgba(0,0,0,0.22)' }} />
                <div style={{ fontFamily: FONTS.hand, fontSize: 34, color: COLORS.red, marginTop: 8 }}>coincidence?</div>
              </div>
            )}
            {showSystem && (
              <div style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 290,
                    height: 158,
                    backgroundColor: '#FEF9C3',
                    borderRadius: 10,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 14px 30px rgba(0,0,0,0.16)',
                  }}
                >
                  <div style={{ fontSize: 28, fontWeight: 700, color: '#18181B' }}>Dekosophy</div>
                  <div style={{ fontSize: 22, color: '#52525B', marginTop: 6 }}>50,000 subscribers</div>
                </div>
                <div style={{ fontFamily: FONTS.hand, fontSize: 34, color: COLORS.red, marginTop: 8 }}>6 months later</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Surface>
  );
};

export const S33OutroThanks: React.FC<SceneProps> = ({ localFrame, durationFrames }) => {
  const p = localFrame / Math.max(1, durationFrames);
  if (p < 0.34) {
    const count = interpolate(p, [0.02, 0.3], [28, 50000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return <SubCounterDark count={count} localFrame={localFrame} />;
  }
  if (p < 0.64) {
    // Callback to the opening YouTube watch page + pinned comment
    return (
      <Surface kind="paper">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 900, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ width: '100%', height: 500, borderRadius: 18, overflow: 'hidden', boxShadow: '0 26px 65px rgba(0,0,0,0.22)' }}>
              <Img src={asset('deko_15_33mNNlz01-E.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: '#0F0F0F' }}>
              The Art of Winning at Anything (Even If You&apos;re Lost Right Now)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <Img src={asset('dekosophy_avatar.jpg')} style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>Dekosophy</div>
                  <div style={{ fontSize: 18, color: COLORS.red, fontWeight: 700 }}>50,000 subscribers</div>
                </div>
              </div>
              <div style={{ backgroundColor: '#0F0F0F', color: '#FFFFFF', padding: '10px 24px', borderRadius: 24, fontSize: 16, fontWeight: 600 }}>
                Subscribe
              </div>
            </div>
          </div>
        </div>
      </Surface>
    );
  }

  // Exact Green Cutting Mat End Screen ("watch this next" + white box + subscribe circle)
  return (
    <Surface kind="mat">
      <Img
        src={asset('dekosophy_avatar.jpg')}
        style={{
          position: 'absolute',
          left: 72,
          top: 56,
          width: 92,
          height: 92,
          borderRadius: '50%',
          objectFit: 'cover',
          border: '2px solid rgba(255,255,255,0.35)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 290,
          top: 390,
          fontFamily: FONTS.hand,
          fontSize: 64,
          color: '#FFFFFF',
        }}
      >
        watch this next
      </div>
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <path d="M 620 490 Q 740 530 855 465" fill="none" stroke="#E62432" strokeWidth="6" strokeLinecap="round" />
        <path d="M 832 458 L 860 462 L 844 486" fill="none" stroke="#E62432" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div
        style={{
          position: 'absolute',
          right: 110,
          top: 130,
          width: 860,
          height: 490,
          backgroundColor: '#FFFFFF',
          borderRadius: 22,
          boxShadow: '0 30px 80px rgba(0,0,0,0.42)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 1210,
          bottom: 115,
          width: 210,
          height: 210,
          borderRadius: '50%',
          border: '4px solid rgba(255,255,255,0.85)',
        }}
      />
    </Surface>
  );
};
