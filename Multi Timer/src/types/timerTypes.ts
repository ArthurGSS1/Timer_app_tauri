export type TimerState = "idle" | "running" | "paused" | "finished";

export interface Timer {
  id: string;
  name: string;
  duration: number;
  remainingTime: number; // Tempo que faltou para o timer acabar, endTimestamp - Date.now
  endTimestamp?: number | undefined; //Date.now + duration, tempo final que o timer tem que chegar para acabar
  state: TimerState;
}