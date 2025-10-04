import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MotionDiv } from "@/components/shared/motion-div";
import { getFeaturedMovie, getMovies, genres } from "@/lib/data";
import { MovieCarousel } from "@/components/movies/movie-carousel";
import { PlayCircle, Info } from "lucide-react";

export default function DashboardPage() {
  const featuredMovie = getFeaturedMovie();
  const allMovies = getMovies();
  const movieGenres = genres;

  return (
    <MotionDiv
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[80vh] w-full">
        <Image
          src={featuredMovie.backdropPath}
          alt={featuredMovie.title}
          fill
          className="object-cover"
          priority
          data-ai-hint="futuristic city"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-4 md:p-12 text-white z-10">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-glow max-w-2xl">
              {featuredMovie.title}
            </h1>
            <p className="max-w-md mt-4 text-sm md:text-base text-muted-foreground">
              {featuredMovie.description}
            </p>
            <div className="flex items-center gap-4 mt-6">
              <Button asChild size="lg" className="button-glow bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href={`/watch/${featuredMovie.id}`}>
                  <PlayCircle className="mr-2" /> Play
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-foreground/10 backdrop-blur-sm text-white hover:bg-foreground/20">
                <Link href={`/movie/${featuredMovie.id}`}>
                  <Info className="mr-2" /> More Info
                </Link>
              </Button>
            </div>
          </MotionDiv>
        </div>
      </div>

      {/* Movie Carousels */}
      <div className="py-8 space-y-12">
        <MovieCarousel title="Trending Now" movies={allMovies.slice(0, 8)} />
        {movieGenres.map((genre) => (
          <MovieCarousel
            key={genre}
            title={genre}
            movies={allMovies.filter((m) => m.genres.includes(genre))}
          />
        ))}
      </div>
    </MotionDiv>
  );
}
