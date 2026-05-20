export type VisualKind =
  | 'orbit'
  | 'eclipse'
  | 'planet'
  | 'rings'
  | 'lens'
  | 'binary';

export type AccentKind = 'red' | 'white';

export interface Project {
  n: string;
  name: string;
  sub: string;
  desc: string;
  stack: string[];
  year: string;
  role: string;
  accent: AccentKind;
  visual: VisualKind;
}

export interface TimelineEntry {
  y: string;
  t: string;
}
