import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { Stage } from './components/Stage';
import { CinematicAppScene } from './scenes/rwaparity/CinematicAppScene';
import { MeetRwaParityScene } from './scenes/rwaparity/MeetRwaParityScene';
import { RwaParityFinaleScene } from './scenes/rwaparity/RwaParityFinaleScene';
import { SlippageTrapScene } from './scenes/rwaparity/SlippageTrapScene';
import { WallStreetGapScene } from './scenes/rwaparity/WallStreetGapScene';

export type RwaParitySceneType =
  | 'wall-street-gap'
  | 'slippage-trap'
  | 'meet-rwa-parity'
  | 'app-parity-board'
  | 'app-dislocation-inspector'
  | 'app-true-net-edge'
  | 'app-dryrun-paper-desk'
  | 'rwa-parity-finale';

export interface RwaParityStoryboard {
  title: string;
  fps: number;
  width: number;
  height: number;
  audioFile?: string;
  scenes: Array<{
    id: string;
    type: RwaParitySceneType;
    durationSec: number;
    narration: string;
  }>;
}

export type RwaParityCompositionProps = {
  storyboard: RwaParityStoryboard;
};

export function getRwaParityTotalFrames(storyboard: RwaParityStoryboard): number {
  return storyboard.scenes.reduce(
    (sum, s) => sum + Math.max(1, Math.round(s.durationSec * storyboard.fps)),
    0
  );
}

const RwaParityRenderer: React.FC<{
  type: RwaParitySceneType;
  durationInFrames: number;
}> = ({ type, durationInFrames }) => {
  switch (type) {
    case 'wall-street-gap':
      return <WallStreetGapScene durationInFrames={durationInFrames} />;
    case 'slippage-trap':
      return <SlippageTrapScene durationInFrames={durationInFrames} />;
    case 'meet-rwa-parity':
      return <MeetRwaParityScene durationInFrames={durationInFrames} />;
    case 'app-parity-board':
      return (
        <CinematicAppScene
          durationInFrames={durationInFrames}
          clipFile="clips/rwa-parity/01-parity-board.mp4"
          playbackRate={1.65}
          stepPill="01 · LIVE PARITY BOARD"
          headline="US Market Clock & Live Solana RWA Board"
          subline="19 Solana RWAs · 40+ issuer tokens · $31M+ DEX liquidity via CoinGecko API"
          cameraKeyframes={[
            { t: 0.0, scale: 1.04, x: 0, y: 0 },
            { t: 0.22, scale: 1.42, x: 0, y: -280 },
            { t: 0.48, scale: 1.24, x: 0, y: -115 },
            { t: 0.78, scale: 1.28, x: -90, y: 95 },
            { t: 1.0, scale: 1.04, x: 0, y: 0 },
          ]}
        />
      );
    case 'app-dislocation-inspector':
      return (
        <CinematicAppScene
          durationInFrames={durationInFrames}
          clipFile="clips/rwa-parity/02-dislocation-inspector.mp4"
          playbackRate={1.03}
          stepPill="02 · 7D REVERSION MATH"
          headline="Cross-Issuer Parity & 168-Hour Reversion"
          subline="Compare xStocks, Backpack & Ondo · 7d Z-score · Spread bps & Price Overlay"
          cameraKeyframes={[
            { t: 0.0, scale: 1.06, x: 160, y: 0 },
            { t: 0.28, scale: 1.38, x: 310, y: -135 },
            { t: 0.62, scale: 1.42, x: 310, y: 120 },
            { t: 0.9, scale: 1.25, x: 260, y: 60 },
            { t: 1.0, scale: 1.08, x: 180, y: 0 },
          ]}
        />
      );
    case 'app-true-net-edge':
      return (
        <CinematicAppScene
          durationInFrames={durationInFrames}
          clipFile="clips/rwa-parity/03-true-net-edge.mp4"
          playbackRate={0.78}
          stepPill="03 · TRUE NET EDGE"
          headline="Live Raydium Routing & Max Profitable Size"
          subline="Subtracts real price impact, pool fee & gas across $500 to $25K"
          cameraKeyframes={[
            { t: 0.0, scale: 1.12, x: 240, y: -40 },
            { t: 0.3, scale: 1.44, x: 310, y: -60 },
            { t: 0.65, scale: 1.48, x: 310, y: 125 },
            { t: 1.0, scale: 1.18, x: 240, y: 30 },
          ]}
        />
      );
    case 'app-dryrun-paper-desk':
      return (
        <CinematicAppScene
          durationInFrames={durationInFrames}
          clipFile="clips/rwa-parity/04-dryrun-paper-desk.mp4"
          playbackRate={1.06}
          stepPill="04 · $0 MAINNET DRY-RUN & DESK"
          headline="Solana Mainnet RPC Dry-Run & $10K Paper Desk"
          subline="Verifies live slot, Token-2022 mint & pool state for $0 · Tracks spread convergence"
          cameraKeyframes={[
            { t: 0.0, scale: 1.15, x: 250, y: 40 },
            { t: 0.38, scale: 1.46, x: 310, y: 125 },
            { t: 0.72, scale: 1.36, x: 310, y: -65 },
            { t: 1.0, scale: 1.06, x: 160, y: 0 },
          ]}
        />
      );
    case 'rwa-parity-finale':
      return <RwaParityFinaleScene durationInFrames={durationInFrames} />;
  }
};

export const RwaParityComposition: React.FC<RwaParityCompositionProps> = ({
  storyboard,
}) => {
  let cursor = 0;

  return (
    <Stage showGround={false}>
      {storyboard.audioFile && <Audio src={staticFile(storyboard.audioFile)} />}
      {storyboard.scenes.map((scene) => {
        const durationInFrames = Math.max(
          1,
          Math.round(scene.durationSec * storyboard.fps)
        );
        const from = cursor;
        cursor += durationInFrames;

        return (
          <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
            <RwaParityRenderer type={scene.type} durationInFrames={durationInFrames} />
          </Sequence>
        );
      })}
    </Stage>
  );
};
