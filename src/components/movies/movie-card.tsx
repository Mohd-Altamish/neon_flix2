import Image from "next/image";
import Link from "next/link";
import { MotionDiv } from "@/components/shared/motion-div";
import type { Movie } from "@/lib/types";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <MotionDiv
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative"
    >
      <Link href={`/movie/${movie.id}`} className="block">
        <div className="aspect-[2/3] w-full overflow-hidden rounded-lg transition-all group-hover:shadow-[0_0_20px_hsl(var(--ring))]">
          <Image
            src={movie.posterPath}
            alt={movie.title}
            width={500}
            height={750}
            className="w-full h-full object-cover transition-transform group-hover:scale-105"
            data-ai-hint="movie poster"
          />
        </div>
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>
    </MotionDiv>
  );
}
