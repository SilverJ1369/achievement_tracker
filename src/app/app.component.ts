import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GameListComponent } from "./games/game-list/game-list.component";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [GameListComponent]
})
export class AppComponent {
  title = 'Achievement-Tracker';
}
