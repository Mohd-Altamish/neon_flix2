import { getMovieById } from "@/lib/data";
import { notFound } from "next/navigation";
import { MotionDiv } from "@/components/shared/motion-div";
import { Logo } from "@/components/ui/logo";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function WatchPage({ params }: { params: { id: string } }) {
  const movie = getMovieById(params.id);

  if (!movie) {
    notFound();
  }

  return (
    <MotionDiv
      className="bg-black flex flex-col h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <header className="p-4 flex items-center justify-between text-white z-10 bg-gradient-to-b from-black/70 to-transparent">
        <Button asChild variant="ghost" className="hover:bg-white/10 text-white">
          <Link href={`/movie/${movie.id}`}>
            <ArrowLeft className="mr-2" />
            Back to details
          </Link>
        </Button>
        <Logo className="text-2xl" />
      </header>
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-6xl aspect-video bg-black">
          <iframe
            width="100%"
            height="100%"
            src={`${movie.trailerUrl}?autoplay=1&controls=1`}
            title={movie.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </MotionDiv>
  );
}
