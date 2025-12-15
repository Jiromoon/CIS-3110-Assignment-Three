# Movie Catalog – Angular Project (Standalone Components)

This project is a movie catalog application built with modern Angular (standalone components).  
It demonstrates core Angular concepts including components, templates, data binding, routing,  
dynamic route parameters, and user-driven search filtering.

The industry focus is **film/entertainment**, simulating an internal tool a streaming service  
or studio might use to browse and review movie information.

---

## ⭐ Features

### 🎬 **Movie List View (Catalog)**
- Displays a catalog of 20 well-known and critically acclaimed films
- Includes title, year, director, genre, rating, and duration
- Uses a responsive **5-column layout** that adapts down to 3 → 2 → 1 on smaller screens
- Clean card-based layout for easy scanning

### 🔍 **Searchable Infrastructure**
- Search box filters movies in **real time**
- Matches fields such as:
  - Title  
  - Genre  
  - Director  
- Implemented using Angular's event binding

### 🧭 **Routing + Navigation**
- `/movies` — main movie catalog
- `/movies/:id` — details page for a specific film
- Navigation is accomplished using:
  - Standalone components
  - Angular Router
  - Route parameters (`ActivatedRoute`)
  - `<router-outlet>` in the root component

### 📄 **Movie Details Page (A-level requirement)**
- Displays complete movie information:
  - Title, year, director, genre
  - Rating
  - Duration
  - Description
- Back button returns the user to the catalog
- Fully meets the Angular “Details Page” tutorial requirement for an A-level project

---

## 🏗️ Architecture

### Components:
- `MoviesComponent` — list + search + navigation links  
- `MovieDetailComponent` — detail view for a selected movie  
- Both are **standalone components**, meaning no `app.module.ts` is required

### Routing:
Defined in `src/app/app.routes.ts`:

**YouTube Walkthrough Link:**  
[Watch the Video](https://www.loom.com/share/ea2e144d5a334bf2874233ba5d5cac4e)


```ts
{ path: 'movies', component: MoviesComponent },
{ path: 'movies/:id', component: MovieDetailComponent }
