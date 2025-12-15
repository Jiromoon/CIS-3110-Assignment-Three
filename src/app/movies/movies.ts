import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Movie } from '../movie';
import { MOVIES } from '../mock-movies';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movies.html',   // <-- matches your file name
  styleUrls: ['./movies.css']     // <-- matches your file name
})
export class MoviesComponent {
  movies: Movie[] = MOVIES;
  searchTerm = '';

  get filteredMovies() {
    const term = this.searchTerm.toLowerCase();
    return this.movies.filter(movie =>
      movie.title.toLowerCase().includes(term) ||
      movie.genre.toLowerCase().includes(term) ||
      movie.director.toLowerCase().includes(term)
    );
  }

  updateSearch(term: string) {
    this.searchTerm = term;
  }
}
