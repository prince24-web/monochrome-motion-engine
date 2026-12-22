import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ChapterProgressBar } from './primitives';
import {
  S01IntroComment,
  S02Intro50k,
  S03IntroLuck,
  S04IntroFive,
  S05Ch1Funny,
  S06Ch1April,
  S07Ch1Thiel,
  S08Ch1Skills,
  S09Ch1Rule,
  S10Ch1Lesson,
  S11Ch1Bridge,
  S12Ch2Original,
  S13Ch2Repackage,
  S14Ch2Scroll,
  S15Ch2Creativity,
  S16Ch2LuckThumb,
  S17Ch2Bridge,
  SceneProps,
} from './scenesPart1';
import {
  S18Ch3Versions,
  S19Ch3Lattice,
  S20Ch3Ludwig,
  S21Ch3Lesson,
  S22Ch3Bridge,
  S23Ch4Fluke,
  S24Ch4Todd,
  S25Ch4Home,
  S26Ch4Vidiq,
  S27Ch4Risk,
  S28Ch5Charisma,
  S29Ch5WinningTime,
  S30Ch5Nineteen,
  S31OutroRecap,
  S32OutroFleming,
  S33OutroThanks,
} from './scenesPart2';

export interface TimingSegment {
  id: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  padAfterSec: number;
  text: string;
}

export interface DekosophyTimings {
  fps: number;
  width: number;
  height: number;
  totalDurationSec: number;
  totalFrames: number;
  segments: TimingSegment[];
}

const SCENE_MAP: Record<string, React.FC<SceneProps>> = {
  s01_intro_comment: S01IntroComment,
  s02_intro_50k: S02Intro50k,
  s03_intro_luck: S03IntroLuck,
  s04_intro_five: S04IntroFive,
  s05_ch1_funny: S05Ch1Funny,
  s06_ch1_april: S06Ch1April,
  s07_ch1_thiel: S07Ch1Thiel,
  s08_ch1_skills: S08Ch1Skills,
  s09_ch1_rule: S09Ch1Rule,
  s10_ch1_lesson: S10Ch1Lesson,
  s11_ch1_bridge: S11Ch1Bridge,
  s12_ch2_original: S12Ch2Original,
  s13_ch2_repackage: S13Ch2Repackage,
  s14_ch2_scroll: S14Ch2Scroll,
  s15_ch2_creativity: S15Ch2Creativity,
  s16_ch2_luck_thumb: S16Ch2LuckThumb,
  s17_ch2_bridge: S17Ch2Bridge,
  s18_ch3_versions: S18Ch3Versions,
  s19_ch3_lattice: S19Ch3Lattice,
  s20_ch3_ludwig: S20Ch3Ludwig,
  s21_ch3_lesson: S21Ch3Lesson,
  s22_ch3_bridge: S22Ch3Bridge,
  s23_ch4_fluke: S23Ch4Fluke,
  s24_ch4_todd: S24Ch4Todd,
  s25_ch4_home: S25Ch4Home,
  s26_ch4_vidiq: S26Ch4Vidiq,
  s27_ch4_risk: S27Ch4Risk,
  s28_ch5_charisma: S28Ch5Charisma,
  s29_ch5_winning_time: S29Ch5WinningTime,
  s30_ch5_nineteen: S30Ch5Nineteen,
  s31_outro_recap: S31OutroRecap,
  s32_outro_fleming: S32OutroFleming,
  s33_outro_thanks: S33OutroThanks,
};

function getChapterMeta(segId: string): { chapter: number; dark: boolean } {
  if (segId.startsWith('s01') || segId.startsWith('s02') || segId.startsWith('s03') || segId.startsWith('s04')) {
    return { chapter: 0, dark: false };
  }
  if (segId.includes('_ch1_')) {
    const dark = segId.includes('thiel') || segId.includes('skills') || segId.includes('rule') || segId.includes('lesson') || segId.includes('bridge');
    return { chapter: 1, dark };
  }
  if (segId.includes('_ch2_')) {
    const dark = segId.includes('luck_thumb') || segId.includes('bridge');
    return { chapter: 2, dark };
  }
  if (segId.includes('_ch3_')) {
    const dark = segId.includes('lattice') || segId.includes('ludwig') || segId.includes('lesson') || segId.includes('bridge');
    return { chapter: 3, dark };
  }
  if (segId.includes('_ch4_')) {
    const dark = segId.includes('todd') || segId.includes('risk');
    return { chapter: 4, dark };
  }
  if (segId.includes('_ch5_')) {
    const dark = segId.includes('nineteen');
    return { chapter: 5, dark };
  }
  return { chapter: 0, dark: true };
}

const SceneWrapper: React.FC<{
  seg: TimingSegment;
  durationFrames: number;
  chapter: number;
  chapterProgress: number;
  darkSurface: boolean;
}> = ({ seg, durationFrames, chapter, chapterProgress, darkSurface }) => {
  const localFrame = useCurrentFrame();
  const Comp = SCENE_MAP[seg.id];
  if (!Comp) return null;
  return (
    <AbsoluteFill>
      <Comp localFrame={localFrame} durationFrames={durationFrames} />
      <ChapterProgressBar
        activeChapter={chapter}
        progressInChapter={chapterProgress}
        darkSurface={darkSurface}
      />
    </AbsoluteFill>
  );
};

export const ArtOfWinningYouTube: React.FC<{
  timings: DekosophyTimings;
}> = ({ timings }) => {
  const { fps } = useVideoConfig();

  // Compute chapter frame bounds for smooth chapter progress bar
  const chapterBounds: Record<number, { start: number; end: number }> = {};
  const computed = timings.segments.map((seg, i) => {
    const nextStart =
      i < timings.segments.length - 1
        ? timings.segments[i + 1].startSec
        : timings.totalDurationSec;
    const from = Math.round(seg.startSec * fps);
    const to = Math.round(nextStart * fps);
    const durationInFrames = Math.max(1, to - from);
    const meta = getChapterMeta(seg.id);
    if (meta.chapter >= 1) {
      if (!chapterBounds[meta.chapter]) {
        chapterBounds[meta.chapter] = { start: from, end: to };
      } else {
        chapterBounds[meta.chapter].end = to;
      }
    }
    return { seg, from, to, durationInFrames, meta };
  });

  const globalFrame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#09090B' }}>
      <Audio src={staticFile('dekosophy/voiceover.mp3')} />
      {computed.map(({ seg, from, durationInFrames, meta }) => {
        const bounds = chapterBounds[meta.chapter];
        const chProg =
          bounds && bounds.end > bounds.start
            ? Math.max(0, Math.min(1, (globalFrame - bounds.start) / (bounds.end - bounds.start)))
            : 0;
        return (
          <Sequence key={seg.id} from={from} durationInFrames={durationInFrames}>
            <SceneWrapper
              seg={seg}
              durationFrames={durationInFrames}
              chapter={meta.chapter}
              chapterProgress={chProg}
              darkSurface={meta.dark}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
