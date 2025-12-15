import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MoviesComponent } from './movies/movies';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MoviesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'movie-catalog';
}
