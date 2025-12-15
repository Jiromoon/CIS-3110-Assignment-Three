import { Movie } from './movie';

export const MOVIES: Movie[] = [
  {
    id: 1,
    title: "Good Will Hunting",
    year: 1997,
    genre: "Drama",
    director: "Gus Van Sant",
    rating: 8.3,
    durationMinutes: 126,
    posterUrl: "https://via.placeholder.com/200x300?text=Good+Will+Hunting",
    description: "A gifted but troubled janitor at MIT must confront his past and accept his own brilliance."
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action / Crime",
    director: "Christopher Nolan",
    rating: 9.0,
    durationMinutes: 152,
    posterUrl: "https://via.placeholder.com/200x300?text=The+Dark+Knight",
    description: "Batman faces the Joker in a battle that pushes Gotham — and its hero — to the edge."
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi / Adventure",
    director: "Christopher Nolan",
    rating: 8.7,
    durationMinutes: 169,
    posterUrl: "https://via.placeholder.com/200x300?text=Interstellar",
    description: "A desperate mission through a wormhole may be humanity’s final hope for survival."
  },
  {
    id: 4,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi / Thriller",
    director: "Christopher Nolan",
    rating: 8.8,
    durationMinutes: 148,
    posterUrl: "https://via.placeholder.com/200x300?text=Inception",
    description: "A thief enters the dreams of others in a daring attempt at corporate espionage."
  },
  {
    id: 5,
    title: "The Social Network",
    year: 2010,
    genre: "Drama",
    director: "David Fincher",
    rating: 7.8,
    durationMinutes: 120,
    posterUrl: "https://via.placeholder.com/200x300?text=The+Social+Network",
    description: "The story of Facebook's founding and the personal conflicts that followed."
  },
  {
    id: 6,
    title: "La La Land",
    year: 2016,
    genre: "Romance / Musical",
    director: "Damien Chazelle",
    rating: 8.0,
    durationMinutes: 128,
    posterUrl: "https://via.placeholder.com/200x300?text=La+La+Land",
    description: "Two artists fall in love while chasing their dreams in Los Angeles."
  },
  {
    id: 7,
    title: "Parasite",
    year: 2019,
    genre: "Thriller / Drama",
    director: "Bong Joon-ho",
    rating: 8.6,
    durationMinutes: 132,
    posterUrl: "https://via.placeholder.com/200x300?text=Parasite",
    description: "A poor family infiltrates a wealthy household with unpredictable consequences."
  },
  {
    id: 8,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    director: "Frank Darabont",
    rating: 9.3,
    durationMinutes: 142,
    posterUrl: "https://via.placeholder.com/200x300?text=Shawshank",
    description: "Two imprisoned men bond over decades, finding hope in unlikely places."
  },
  {
    id: 9,
    title: "The Godfather",
    year: 1972,
    genre: "Crime / Drama",
    director: "Francis Ford Coppola",
    rating: 9.2,
    durationMinutes: 175,
    posterUrl: "https://via.placeholder.com/200x300?text=Godfather",
    description: "An aging patriarch hands control of his crime dynasty to his reluctant son."
  },
  {
    id: 10,
    title: "Pulp Fiction",
    year: 1994,
    genre: "Crime / Drama",
    director: "Quentin Tarantino",
    rating: 8.9,
    durationMinutes: 154,
    posterUrl: "https://via.placeholder.com/200x300?text=Pulp+Fiction",
    description: "Interconnected stories of crime, redemption, and dark humor unfold in LA."
  },
  {
    id: 11,
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    genre: "Animation / Action",
    director: "Joaquim Dos Santos, Kemp Powers, Justin K. Thompson",
    rating: 8.7,
    durationMinutes: 140,
    posterUrl: "https://via.placeholder.com/200x300?text=Spider-Verse",
    description: "Miles Morales travels across the multiverse, confronting destiny and new threats."
  },
  {
    id: 12,
    title: "Oppenheimer",
    year: 2023,
    genre: "Historical Drama",
    director: "Christopher Nolan",
    rating: 8.4,
    durationMinutes: 180,
    posterUrl: "https://via.placeholder.com/200x300?text=Oppenheimer",
    description: "A portrait of J. Robert Oppenheimer and the dawn of the atomic age."
  },

  /* ⭐ NEW 8 MOVIES ⭐ */

  {
    id: 13,
    title: "Fight Club",
    year: 1999,
    genre: "Drama / Thriller",
    director: "David Fincher",
    rating: 8.8,
    durationMinutes: 139,
    posterUrl: "https://via.placeholder.com/200x300?text=Fight+Club",
    description: "An insomniac office worker forms an underground fight club that spirals out of control."
  },
  {
    id: 14,
    title: "The Matrix",
    year: 1999,
    genre: "Sci-Fi / Action",
    director: "The Wachowskis",
    rating: 8.7,
    durationMinutes: 136,
    posterUrl: "https://via.placeholder.com/200x300?text=The+Matrix",
    description: "A hacker discovers the nature of reality and becomes humanity's unlikely savior."
  },
  {
    id: 15,
    title: "Whiplash",
    year: 2014,
    genre: "Drama / Music",
    director: "Damien Chazelle",
    rating: 8.5,
    durationMinutes: 106,
    posterUrl: "https://via.placeholder.com/200x300?text=Whiplash",
    description: "A determined drummer pushes himself to the limit under a ruthless instructor."
  },
  {
    id: 16,
    title: "Forrest Gump",
    year: 1994,
    genre: "Drama / Romance",
    director: "Robert Zemeckis",
    rating: 8.8,
    durationMinutes: 142,
    posterUrl: "https://via.placeholder.com/200x300?text=Forrest+Gump",
    description: "A slow-witted but kind-hearted man influences several historical events."
  },
  {
    id: 17,
    title: "The Wolf of Wall Street",
    year: 2013,
    genre: "Biography / Crime",
    director: "Martin Scorsese",
    rating: 8.2,
    durationMinutes: 180,
    posterUrl: "https://via.placeholder.com/200x300?text=Wolf+of+Wall+Street",
    description: "Jordan Belfort rises and falls in a world of excess, greed, and corruption."
  },
  {
    id: 18,
    title: "Avatar: The Way of Water",
    year: 2022,
    genre: "Sci-Fi / Adventure",
    director: "James Cameron",
    rating: 7.8,
    durationMinutes: 192,
    posterUrl: "https://via.placeholder.com/200x300?text=Avatar+2",
    description: "Jake Sully and Neytiri protect their family in the breathtaking oceans of Pandora."
  },
  {
    id: 19,
    title: "Everything Everywhere All at Once",
    year: 2022,
    genre: "Sci-Fi / Comedy / Drama",
    director: "Dan Kwan & Daniel Scheinert",
    rating: 8.0,
    durationMinutes: 139,
    posterUrl: "https://via.placeholder.com/200x300?text=EEAAO",
    description: "A woman is thrust into a multiverse adventure that explores identity, purpose, and connection."
  },
  {
    id: 20,
    title: "The Pursuit of Happyness",
    year: 2006,
    genre: "Drama / Biography",
    director: "Gabriele Muccino",
    rating: 8.0,
    durationMinutes: 117,
    posterUrl: "https://via.placeholder.com/200x300?text=Pursuit+of+Happyness",
    description: "A struggling salesman becomes homeless while raising his young son and chasing a better life."
  }
];
