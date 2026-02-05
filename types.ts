export type GameState = 'IDLE' | 'MONSTER' | 'SUCCESS';

export interface Position {
  x: number;
  y: number;
}

export interface FloatingElement {
  id: number;
  content: string;
  left: number;
  top: number;
  size: number;
  speed: number;
  delay: number;
}
