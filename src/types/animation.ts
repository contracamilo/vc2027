import type { ReactNode } from 'react';

export interface TimelineContextValue {
  time: number;
  duration: number;
  playing: boolean;
  setTime: (time: number | ((prev: number) => number)) => void;
  setPlaying: (playing: boolean | ((prev: boolean) => boolean)) => void;
}

export interface SpriteContextValue {
  localTime: number;
  progress: number;
  duration: number;
  visible: boolean;
}

export type SpriteChildren =
  | ReactNode
  | ((ctx: SpriteContextValue) => ReactNode);
