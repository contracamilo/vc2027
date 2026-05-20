import { createContext, useContext } from 'react';
import type { SpriteContextValue } from '@/types';

const defaultValue: SpriteContextValue = {
  localTime: 0,
  progress: 0,
  duration: 0,
  visible: false,
};

export const SpriteContext = createContext<SpriteContextValue>(defaultValue);

export const useSprite = (): SpriteContextValue => useContext(SpriteContext);
