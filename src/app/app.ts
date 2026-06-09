import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Portifolio } from "./portifolio/portifolio";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Portifolio],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('portfolio');
}
