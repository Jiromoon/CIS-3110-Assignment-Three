import { Routes } from '@angular/router';
import { MoviesComponent } from './movies/movies';
import { MovieDetailComponent } from './movie-detail/movie-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'movies', pathMatch: 'full' },
  { path: 'movies', component: MoviesComponent },
  { path: 'movies/:id', component: MovieDetailComponent }
];
