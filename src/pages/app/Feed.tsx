import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle } from "lucide-react";
import { toast } from "sonner";

interface Post {
  id: string;
  content: string;
  image_url: string | null;
  likes_count: number;
  created_at: string;
  user_id: string;
  user_name?: string;
  restaurant_name?: string;
}

const Feed = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data: postsData, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(20);

      if (error) throw error;

      // Fetch profile and restaurant data for each post
      const enrichedPosts = await Promise.all(
        (postsData || []).map(async (post) => {
          const { data: profile } = await supabase
            .from("profiles")
            .select("full_name")
            .eq("id", post.user_id)
            .maybeSingle();

          let restaurant_name;
          if (post.restaurant_id) {
            const { data: restaurant } = await supabase
              .from("restaurants")
              .select("name")
              .eq("id", post.restaurant_id)
              .maybeSingle();
            restaurant_name = restaurant?.name;
          }

          return {
            ...post,
            user_name: profile?.full_name || "Unknown",
            restaurant_name,
          };
        })
      );

      setPosts(enrichedPosts);
    } catch (error: any) {
      toast.error("Failed to load feed");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Loading feed...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-3xl font-bold mb-6">Food Feed</h1>
      
      {posts.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">No posts yet. Be the first to share!</p>
          </CardContent>
        </Card>
      ) : (
        posts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>
                    {post.user_name?.charAt(0) || "?"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{post.user_name || "Unknown"}</p>
                  {post.restaurant_name && (
                    <p className="text-sm text-muted-foreground">at {post.restaurant_name}</p>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="mb-4">{post.content}</p>
              {post.image_url && (
                <img
                  src={post.image_url}
                  alt="Post"
                  className="w-full rounded-lg object-cover max-h-96"
                />
              )}
            </CardContent>
            <CardFooter className="flex gap-4">
              <Button variant="ghost" size="sm">
                <Heart className="w-5 h-5 mr-2" />
                {post.likes_count}
              </Button>
              <Button variant="ghost" size="sm">
                <MessageCircle className="w-5 h-5 mr-2" />
                Comment
              </Button>
            </CardFooter>
          </Card>
        ))
      )}
    </div>
  );
};

export default Feed;
