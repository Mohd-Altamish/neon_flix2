import type { Movie } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getPosterUrl = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? image.imageUrl : 'https://picsum.photos/seed/fallback/500/750';
}

const getBackdropUrl = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? image.imageUrl : 'https://picsum.photos/seed/fallback-hero/1600/900';
}

export const movies: Movie[] = [
  {
    id: 'cosmic-odyssey',
    title: 'Cosmic Odyssey',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    posterPath: getPosterUrl('movie-poster-1'),
    backdropPath: getBackdropUrl('hero-image-1'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    rating: 8.6,
    releaseYear: 2024,
  },
  {
    id: 'rogue-agent',
    title: 'Rogue Agent',
    description: 'When a top-secret mission goes wrong, a lone agent must fight his way through a city of spies to clear his name.',
    posterPath: getPosterUrl('movie-poster-2'),
    backdropPath: getBackdropUrl('hero-image-2'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Action', 'Thriller'],
    rating: 7.9,
    releaseYear: 2023,
  },
  {
    id: 'echoes-of-time',
    title: 'Echoes of Time',
    description: 'Two people from different centuries find themselves mysteriously connected, challenging the laws of time and love.',
    posterPath: getPosterUrl('movie-poster-3'),
    backdropPath: getBackdropUrl('hero-image-3'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Drama', 'Romance', 'Fantasy'],
    rating: 8.2,
    releaseYear: 2022,
  },
  {
    id: 'the-last-laugh',
    title: 'The Last Laugh',
    description: 'A struggling comedian on the verge of giving up gets one last shot at fame, but it comes at a ridiculous price.',
    posterPath: getPosterUrl('movie-poster-4'),
    backdropPath: getBackdropUrl('hero-image-1'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Comedy'],
    rating: 7.1,
    releaseYear: 2024,
  },
  {
    id: 'shadow-protocol',
    title: 'Shadow Protocol',
    description: 'A hacker uncovers a vast conspiracy, putting him in the crosshairs of a shadowy organization that will stop at nothing to silence him.',
    posterPath: getPosterUrl('movie-poster-5'),
    backdropPath: getBackdropUrl('hero-image-2'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Thriller', 'Mystery', 'Sci-Fi'],
    rating: 8.9,
    releaseYear: 2021,
  },
  {
    id: 'pixel-pals',
    title: 'Pixel Pals',
    description: 'Two video game characters escape their 8-bit world and embark on an adventure in the real world to save their home from a virus.',
    posterPath: getPosterUrl('movie-poster-6'),
    backdropPath: getBackdropUrl('hero-image-3'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Animation', 'Comedy', 'Family'],
    rating: 7.8,
    releaseYear: 2023,
  },
  {
    id: 'the-emerald-kingdom',
    title: 'The Emerald Kingdom',
    description: 'A young hero must journey to a mythical land to find a cure for her ailing father, battling magical beasts along the way.',
    posterPath: getPosterUrl('movie-poster-7'),
    backdropPath: getBackdropUrl('hero-image-1'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Fantasy', 'Adventure'],
    rating: 8.1,
    releaseYear: 2022,
  },
  {
    id: 'the-grinning-man',
    title: 'The Grinning Man',
    description: 'A suburban family is terrorized by a supernatural entity that manifests as a man with a permanent, unsettling grin.',
    posterPath: getPosterUrl('movie-poster-8'),
    backdropPath: getBackdropUrl('hero-image-2'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Horror', 'Supernatural'],
    rating: 7.5,
    releaseYear: 2024,
  },
    {
    id: 'summer-in-paris',
    title: 'Summer in Paris',
    description: 'An American writer and a French artist fall in love over one magical summer in Paris, but their time is running out.',
    posterPath: getPosterUrl('movie-poster-9'),
    backdropPath: getBackdropUrl('hero-image-3'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Romance', 'Drama'],
    rating: 7.9,
    releaseYear: 2021,
  },
  {
    id: 'the-wild-planet',
    title: 'The Wild Planet',
    description: 'A breathtaking look at the most remote and untouched corners of our planet, and the incredible wildlife that inhabits them.',
    posterPath: getPosterUrl('movie-poster-10'),
    backdropPath: getBackdropUrl('hero-image-1'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Documentary', 'Nature'],
    rating: 9.2,
    releaseYear: 2023,
  },
  {
    id: 'nebula-drifters',
    title: 'Nebula Drifters',
    description: 'A group of rogue traders and their sentient ship navigate the dangerous outer rims of the galaxy, one heist at a time.',
    posterPath: getPosterUrl('movie-poster-11'),
    backdropPath: getBackdropUrl('hero-image-2'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Sci-Fi', 'Action'],
    rating: 8.3,
    releaseYear: 2022,
  },
  {
    id: 'dust-devil',
    title: 'Dust Devil',
    description: 'In the lawless old west, a lone gunslinger seeks revenge on the gang that left him for dead.',
    posterPath: getPosterUrl('movie-poster-12'),
    backdropPath: getBackdropUrl('hero-image-3'),
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Western', 'Action'],
    rating: 7.4,
    releaseYear: 2020,
  }
];

export const getMovies = () => movies;

export const getMovieById = (id: string) => movies.find(movie => movie.id === id);

export const getMoviesByGenre = (genre: string) => movies.filter(movie => movie.genres.includes(genre));

export const getFeaturedMovie = () => movies[0];

export const genres = [...new Set(movies.flatMap(movie => movie.genres))];
