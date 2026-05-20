import { createContext, useContext } from 'react';
import type { TimelineContextValue } from '@/types';

const defaultValue: TimelineContextValue = {
  time: 0,
  duration: 0,
  playing: false,
  setTime: () => {},
  setPlaying: () => {},
};

export const TimelineContext = createContext<TimelineContextValue>(defaultValue);

export const useTimeline = (): TimelineContextValue => useContext(TimelineContext);

export const useTime = (): number => useContext(TimelineContext).time;
