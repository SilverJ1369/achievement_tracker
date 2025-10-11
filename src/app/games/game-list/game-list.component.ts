import { Component, inject, OnInit } from '@angular/core';
import { GameService } from '../../shared/services/game.service';

@Component({
  selector: 'app-game-list',
  imports: [],
  templateUrl: './game-list.component.html',
  styleUrl: './game-list.component.css'
})
export class GameListComponent implements OnInit {

  svc = inject(GameService)

  ngOnInit(): void {
    this.svc.gameList.set(this.svc.loadGames());
  }

}
