import React from 'react';
import { Composition } from 'remotion';
import {
  AsymmetricComposition,
  AsymmetricStoryboard,
  getAsymmetricTotalFrames,
} from './AsymmetricComposition';
import {
  AttentionComposition,
  AttentionStoryboard,
  getAttentionTotalFrames,
} from './AttentionComposition';
import asymmetricBetRaw from './data/asymmetric-bet.json';
import attentionTaxRaw from './data/attention-tax.json';
import compoundingRepRaw from './data/compounding-reputation.json';
import consistencyRaw from './data/consistency-beats-talent.json';
import dopamineDebtRaw from './data/dopamine-debt.json';
import environmentRaw from './data/environment-willpower.json';
import fullOnePercentRaw from './data/full-one-percent.json';
import hundredShotRaw from './data/hundred-shot-rule.json';
import leverageTrapRaw from './data/leverage-trap.json';
import onePercentSignalRaw from './data/one-percent-signal.json';
import openingDemoRaw from './data/opening-demo.json';
import smartBrokeRaw from './data/smart-people-broke.json';
import sunkCostRaw from './data/sunk-cost-trap.json';
import visibilityRaw from './data/visibility-paradox.json';
import rwaParityRaw from './data/rwa-parity-demo.json';
import {
  getRwaParityTotalFrames,
  RwaParityComposition,
  RwaParityStoryboard,
} from './RwaParityComposition';
import {
  DopamineComposition,
  DopamineStoryboard,
  getDopamineTotalFrames,
} from './DopamineComposition';
import {
  EnvironmentComposition,
  EnvironmentStoryboard,
  getEnvironmentTotalFrames,
} from './EnvironmentComposition';
import {
  getHundredShotTotalFrames,
  HundredShotComposition,
  HundredShotStoryboard,
} from './HundredShotComposition';
import {
  getSmartBrokeTotalFrames,
  SmartBrokeComposition,
  SmartBrokeStoryboard,
} from './SmartBrokeComposition';
import {
  getSunkCostTotalFrames,
  SunkCostComposition,
  SunkCostStoryboard,
} from './SunkCostComposition';
import {
  getLeverageTotalFrames,
  LeverageComposition,
  LeverageStoryboard,
} from './LeverageComposition';
import {
  getReputationTotalFrames,
  ReputationComposition,
  ReputationStoryboard,
} from './ReputationComposition';
import {
  getSignalTotalFrames,
  SignalComposition,
  SignalStoryboard,
} from './SignalComposition';
import { VideoStoryboard } from './schema/storyboard';
import { getTotalFrames, VideoComposition } from './VideoComposition';
import {
  getVisibilityTotalFrames,
  VisibilityComposition,
  VisibilityStoryboard,
} from './VisibilityComposition';
import dekosophyTimingsRaw from './data/dekosophy-timings.json';
import {
  ArtOfWinningYouTube,
  DekosophyTimings,
} from './dekosophy/ArtOfWinningYouTube';

const openingDemo = openingDemoRaw as VideoStoryboard;
const fullOnePercent = fullOnePercentRaw as VideoStoryboard;
const consistencyBeatsTalent = consistencyRaw as VideoStoryboard;
const leverageTrap = leverageTrapRaw as LeverageStoryboard;
const dopamineDebt = dopamineDebtRaw as DopamineStoryboard;
const hundredShotRule = hundredShotRaw as HundredShotStoryboard;
const smartPeopleBroke = smartBrokeRaw as SmartBrokeStoryboard;
const attentionTax = attentionTaxRaw as AttentionStoryboard;
const compoundingReputation = compoundingRepRaw as ReputationStoryboard;
const asymmetricBet = asymmetricBetRaw as AsymmetricStoryboard;
const environmentWillpower = environmentRaw as EnvironmentStoryboard;
const visibilityParadox = visibilityRaw as VisibilityStoryboard;
const sunkCostTrap = sunkCostRaw as SunkCostStoryboard;
const onePercentSignal = onePercentSignalRaw as SignalStoryboard;
const rwaParityDemo = rwaParityRaw as RwaParityStoryboard;
const dekosophyTimings = dekosophyTimingsRaw as DekosophyTimings;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OpeningDemo"
        component={VideoComposition}
        durationInFrames={getTotalFrames(openingDemo)}
        fps={openingDemo.fps}
        width={openingDemo.width}
        height={openingDemo.height}
        defaultProps={{
          storyboard: openingDemo,
        }}
      />
      <Composition
        id="FullOnePercent"
        component={VideoComposition}
        durationInFrames={getTotalFrames(fullOnePercent)}
        fps={fullOnePercent.fps}
        width={fullOnePercent.width}
        height={fullOnePercent.height}
        defaultProps={{
          storyboard: fullOnePercent,
        }}
      />
      <Composition
        id="ConsistencyBeatsTalent"
        component={VideoComposition}
        durationInFrames={getTotalFrames(consistencyBeatsTalent)}
        fps={consistencyBeatsTalent.fps}
        width={consistencyBeatsTalent.width}
        height={consistencyBeatsTalent.height}
        defaultProps={{
          storyboard: consistencyBeatsTalent,
        }}
      />
      <Composition
        id="LeverageTrap"
        component={LeverageComposition}
        durationInFrames={getLeverageTotalFrames(leverageTrap)}
        fps={leverageTrap.fps}
        width={leverageTrap.width}
        height={leverageTrap.height}
        defaultProps={{
          storyboard: leverageTrap,
        }}
      />
      <Composition
        id="DopamineDebt"
        component={DopamineComposition}
        durationInFrames={getDopamineTotalFrames(dopamineDebt)}
        fps={dopamineDebt.fps}
        width={dopamineDebt.width}
        height={dopamineDebt.height}
        defaultProps={{
          storyboard: dopamineDebt,
        }}
      />
      <Composition
        id="HundredShotRule"
        component={HundredShotComposition}
        durationInFrames={getHundredShotTotalFrames(hundredShotRule)}
        fps={hundredShotRule.fps}
        width={hundredShotRule.width}
        height={hundredShotRule.height}
        defaultProps={{
          storyboard: hundredShotRule,
        }}
      />
      <Composition
        id="SmartPeopleBroke"
        component={SmartBrokeComposition}
        durationInFrames={getSmartBrokeTotalFrames(smartPeopleBroke)}
        fps={smartPeopleBroke.fps}
        width={smartPeopleBroke.width}
        height={smartPeopleBroke.height}
        defaultProps={{
          storyboard: smartPeopleBroke,
        }}
      />
      <Composition
        id="AttentionTax"
        component={AttentionComposition}
        durationInFrames={getAttentionTotalFrames(attentionTax)}
        fps={attentionTax.fps}
        width={attentionTax.width}
        height={attentionTax.height}
        defaultProps={{
          storyboard: attentionTax,
        }}
      />
      <Composition
        id="CompoundingReputation"
        component={ReputationComposition}
        durationInFrames={getReputationTotalFrames(compoundingReputation)}
        fps={compoundingReputation.fps}
        width={compoundingReputation.width}
        height={compoundingReputation.height}
        defaultProps={{
          storyboard: compoundingReputation,
        }}
      />
      <Composition
        id="AsymmetricBet"
        component={AsymmetricComposition}
        durationInFrames={getAsymmetricTotalFrames(asymmetricBet)}
        fps={asymmetricBet.fps}
        width={asymmetricBet.width}
        height={asymmetricBet.height}
        defaultProps={{
          storyboard: asymmetricBet,
        }}
      />
      <Composition
        id="EnvironmentWillpower"
        component={EnvironmentComposition}
        durationInFrames={getEnvironmentTotalFrames(environmentWillpower)}
        fps={environmentWillpower.fps}
        width={environmentWillpower.width}
        height={environmentWillpower.height}
        defaultProps={{
          storyboard: environmentWillpower,
        }}
      />
      <Composition
        id="VisibilityParadox"
        component={VisibilityComposition}
        durationInFrames={getVisibilityTotalFrames(visibilityParadox)}
        fps={visibilityParadox.fps}
        width={visibilityParadox.width}
        height={visibilityParadox.height}
        defaultProps={{
          storyboard: visibilityParadox,
        }}
      />
      <Composition
        id="SunkCostTrap"
        component={SunkCostComposition}
        durationInFrames={getSunkCostTotalFrames(sunkCostTrap)}
        fps={sunkCostTrap.fps}
        width={sunkCostTrap.width}
        height={sunkCostTrap.height}
        defaultProps={{
          storyboard: sunkCostTrap,
        }}
      />
      <Composition
        id="OnePercentSignal"
        component={SignalComposition}
        durationInFrames={getSignalTotalFrames(onePercentSignal)}
        fps={onePercentSignal.fps}
        width={onePercentSignal.width}
        height={onePercentSignal.height}
        defaultProps={{
          storyboard: onePercentSignal,
        }}
      />
      <Composition
        id="RwaParityDemo"
        component={RwaParityComposition}
        durationInFrames={getRwaParityTotalFrames(rwaParityDemo)}
        fps={rwaParityDemo.fps}
        width={rwaParityDemo.width}
        height={rwaParityDemo.height}
        defaultProps={{
          storyboard: rwaParityDemo,
        }}
      />
      <Composition
        id="ArtOfWinningYouTube"
        component={ArtOfWinningYouTube}
        durationInFrames={dekosophyTimings.totalFrames}
        fps={dekosophyTimings.fps}
        width={dekosophyTimings.width}
        height={dekosophyTimings.height}
        defaultProps={{
          timings: dekosophyTimings,
        }}
      />
    </>
  );
};
