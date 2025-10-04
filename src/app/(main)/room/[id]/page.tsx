import { getMovieById } from "@/lib/data";
import { notFound } from "next/navigation";
import { MotionDiv } from "@/components/shared/motion-div";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Copy, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function WatchRoomPage({ params }: { params: { id: string } }) {
  const movie = getMovieById(params.id);

  if (!movie) {
    notFound();
  }

  const messages = [
    { user: 'Alex', text: 'Ready for this?', avatar: 'https://i.pravatar.cc/150?u=alex' },
    { user: 'Mia', text: 'Yesss! I\'ve heard it\'s amazing!', avatar: 'https://i.pravatar.cc/150?u=mia' },
    { user: 'You', text: 'Let\'s gooo! 🍿', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  ];

  return (
    <MotionDiv
      className="flex flex-col md:flex-row h-[calc(100vh-4rem)] bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex-grow flex items-center justify-center p-4 bg-black">
        <div className="w-full aspect-video bg-black relative">
           <iframe
            width="100%"
            height="100%"
            src={`${movie.trailerUrl}?autoplay=0&controls=1`}
            title={movie.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm p-2 rounded-lg flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-accent" />
            <span>3 watching</span>
          </div>
        </div>
      </div>
      <Card className="w-full md:w-80 lg:w-96 flex flex-col rounded-none border-t-0 border-b-0 border-r-0">
        <CardHeader className="p-4 border-b">
            <h3 className="font-semibold text-lg">{movie.title} - Watch Party</h3>
            <Button size="sm" variant="outline" className="mt-2 w-full">
                <Copy className="mr-2 h-4 w-4" /> Invite Friends
            </Button>
        </CardHeader>
        <CardContent className="flex-grow p-4 overflow-y-auto space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.user === 'You' ? 'justify-end' : ''}`}>
              {msg.user !== 'You' && <Avatar className="w-8 h-8"><AvatarImage src={msg.avatar} /><AvatarFallback>{msg.user.charAt(0)}</AvatarFallback></Avatar>}
              <div className={`rounded-lg px-3 py-2 max-w-[80%] ${msg.user === 'You' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                <p className="font-bold text-xs">{msg.user}</p>
                <p className="text-sm">{msg.text}</p>
              </div>
              {msg.user === 'You' && <Avatar className="w-8 h-8"><AvatarImage src={msg.avatar} /><AvatarFallback>Y</AvatarFallback></Avatar>}
            </div>
          ))}
        </CardContent>
        <CardFooter className="p-4 border-t">
          <div className="relative w-full">
            <Input placeholder="Type a message..." className="pr-10" />
            <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </MotionDiv>
  );
}
