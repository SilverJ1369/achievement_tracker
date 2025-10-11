import { Injectable, signal } from '@angular/core';
import { Game } from '../models/game';

@Injectable({
  providedIn: 'root'
})
export class GameService {

  //private injects

  gameList = signal<Game[]>([]); // Signal to hold the list of games

  constructor() { }

  private static readonly SEED: Game[] = [
    { appid: 1, gameName: "Stardew Valley", gameVersion: 1, availableGameStats: [] },
    { appid: 2, gameName: "Terraria", gameVersion: 1, availableGameStats: [] },
    { appid: 3, gameName: "The Witcher 3: Wild Hunt", gameVersion: 1, availableGameStats: [] },
    { appid: 4, gameName: "Hollow Knight", gameVersion: 1, availableGameStats: [] },
    { appid: 5, gameName: "Celeste", gameVersion: 1, availableGameStats: [] },
    { appid: 6, gameName: "Dark Souls III", gameVersion: 1, availableGameStats: [] },
    { appid: 7, gameName: "Slay the Spire", gameVersion: 1, availableGameStats: [] },
    { appid: 8, gameName: "Cuphead", gameVersion: 1, availableGameStats: [] },
  ]

  loadGames(): Game[] {
    this.gameList.set(GameService.SEED);
    return this.gameList()
  }
}

