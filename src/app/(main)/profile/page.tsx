import { getMovies } from "@/lib/data";
import { MotionDiv } from "@/components/shared/motion-div";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MovieCard } from "@/components/movies/movie-card";

export default function ProfilePage() {
  const watchHistory = getMovies().slice(4, 10);

  return (
    <MotionDiv
      className="container max-w-6xl mx-auto py-12 px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
        <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-primary button-glow">
          <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User avatar" />
          <AvatarFallback className="text-4xl">U</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-glow">User One</h1>
          <p className="text-lg text-muted-foreground mt-2">user.one@example.com</p>
        </div>
      </div>

      <Tabs defaultValue="history">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="history">Watch History</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="history" className="mt-8">
            <h2 className="text-2xl font-headline font-semibold mb-4">Recently Watched</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {watchHistory.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </TabsContent>
        <TabsContent value="settings" className="mt-8">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>Manage your account settings and preferences.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" defaultValue="User One" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="user.one@example.com" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="password">Change Password</Label>
                    <Input id="password" type="password" placeholder="New Password" />
                </div>
                 <Button className="button-glow">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </MotionDiv>
  );
}
