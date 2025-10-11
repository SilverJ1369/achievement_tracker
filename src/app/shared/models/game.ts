import { Achievement } from "./achievement";

export interface Game {
  appid: number;
  gameName: string;
  gameVersion: number;
  availableGameStats: Achievement[];
}
