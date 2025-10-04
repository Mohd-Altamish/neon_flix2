import Link from 'next/link';
import { ThreeBackground } from '@/components/three/three-background';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/ui/logo';
import { MotionDiv } from '@/components/shared/motion-div';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <ThreeBackground />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white bg-black bg-opacity-50">
        <MotionDiv
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <Logo className="text-7xl md:text-9xl mb-4" />
          <h2 className="text-xl md:text-2xl font-body text-muted-foreground max-w-2xl mx-auto mb-8">
            Your Cinematic Universe. Reimagined.
            <br />
            Stream thousands of movies and shows in a stunning 3D environment.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="button-glow bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/signup">
                Get Started <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </MotionDiv>
      </div>
    </div>
  );
}
