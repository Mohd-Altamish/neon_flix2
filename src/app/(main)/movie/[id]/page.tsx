import { getMovieById, getMovies } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Star, Calendar, Clapperboard, MonitorPlay } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MovieCarousel } from "@/components/movies/movie-carousel";
import { MotionDiv } from "@/components/shared/motion-div";

export default function MovieDetailPage({ params }: { params: { id: string } }) {
  const movie = getMovieById(params.id);
  const relatedMovies = getMovies().filter(m => m.id !== params.id && m.genres.some(g => movie?.genres.includes(g))).slice(0, 8);

  if (!movie) {
    notFound();
  }

  return (
    <MotionDiv
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative h-[50vh] md:h-[70vh] w-full">
        <Image
          src={movie.backdropPath}
          alt={movie.title}
          fill
          className="object-cover opacity-30"
          priority
          data-ai-hint="movie scene"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="container -mt-48 md:-mt-64 relative z-10 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          <MotionDiv
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="aspect-[2/3] w-full max-w-sm mx-auto overflow-hidden rounded-xl shadow-2xl shadow-primary/10 border-2 border-primary/20">
              <Image
                src={movie.posterPath}
                alt={movie.title}
                width={500}
                height={750}
                className="w-full h-full object-cover"
                data-ai-hint="movie poster"
              />
            </div>
          </MotionDiv>
          
          <MotionDiv 
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-glow">
              {movie.title}
            </h1>
            
            <div className="flex items-center flex-wrap gap-x-4 gap-y-2 mt-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-accent" /> {movie.rating.toFixed(1)}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent" /> {movie.releaseYear}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              {movie.genres.map((genre) => (
                <Badge key={genre} variant="outline" className="text-accent border-accent">
                  {genre}
                </Badge>
              ))}
            </div>

            <p className="mt-6 text-base text-foreground/80 leading-relaxed">
              {movie.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button asChild size="lg" className="button-glow">
                <Link href={`/watch/${movie.id}`}>
                  <Clapperboard className="mr-2" /> Watch Now
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={`/room/${movie.id}`}>
                  <MonitorPlay className="mr-2" /> Watch Together
                </Link>
              </Button>
            </div>
          </MotionDiv>
        </div>
      </div>

      <div className="mt-16 md:mt-24">
        <MovieCarousel title="You Might Also Like" movies={relatedMovies} />
      </div>
    </MotionDiv>
  );
}
