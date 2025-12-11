import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Heart, ChevronUp } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface Profile {
  id: string;
  full_name: string;
  bio: string | null;
  favorite_cuisines: string[];
  dietary_preferences: string[];
  top_dishes: string[];
}

const Swipe = () => {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Get profiles excluding current user and already swiped
      const { data: swipedIds } = await supabase
        .from("swipes")
        .select("swiped_id")
        .eq("swiper_id", user.id);

      const excludeIds = [user.id, ...(swipedIds?.map(s => s.swiped_id) || [])];

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .not("id", "in", `(${excludeIds.join(",")})`)
        .limit(10);

      if (error) throw error;
      setProfiles(data || []);
    } catch (error: any) {
      toast.error("Failed to load profiles");
    } finally {
      setLoading(false);
    }
  };

  const handleSwipe = async (direction: "left" | "right") => {
    const currentProfile = profiles[currentIndex];
    if (!currentProfile) return;

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error } = await supabase.from("swipes").insert({
        swiper_id: user.id,
        swiped_id: currentProfile.id,
        direction,
      });

      if (error) throw error;

      if (direction === "right") {
        // Check if it's a match
        const { data: matchData } = await supabase
          .from("matches")
          .select("*")
          .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
          .or(`user1_id.eq.${currentProfile.id},user2_id.eq.${currentProfile.id}`)
          .maybeSingle();

        if (matchData) {
          toast.success("🎉 It's a match!", {
            description: `You and ${currentProfile.full_name} can now connect!`,
          });
        }
      }

      if (currentIndex < profiles.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        toast.info("No more profiles", {
          description: "Check back later for more foodies!",
        });
      }
    } catch (error: any) {
      toast.error("Failed to record swipe");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Loading profiles...</p>
      </div>
    );
  }

  if (profiles.length === 0 || currentIndex >= profiles.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <h2 className="text-2xl font-bold mb-4">No More Profiles</h2>
        <p className="text-muted-foreground mb-6">Check back later for more foodies!</p>
        <Button onClick={() => navigate("/app/feed")}>Go to Feed</Button>
      </div>
    );
  }

  const currentProfile = profiles[currentIndex];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="overflow-hidden">
          <div className="h-96 bg-gradient-card flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-5xl font-bold text-primary">
                  {currentProfile.full_name.charAt(0)}
                </span>
              </div>
              <h2 className="text-3xl font-bold mb-2">{currentProfile.full_name}</h2>
              {currentProfile.bio && (
                <p className="text-muted-foreground mb-4">{currentProfile.bio}</p>
              )}
            </div>
          </div>
          <CardContent className="p-6 space-y-4">
            {currentProfile.favorite_cuisines.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold mb-2">Favorite Cuisines</h3>
                <div className="flex flex-wrap gap-2">
                  {currentProfile.favorite_cuisines.map((cuisine) => (
                    <Badge key={cuisine} variant="secondary">
                      {cuisine}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {currentProfile.top_dishes.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold mb-2">Top Dishes</h3>
                <div className="flex flex-wrap gap-2">
                  {currentProfile.top_dishes.map((dish) => (
                    <Badge key={dish} variant="outline">
                      {dish}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {currentProfile.dietary_preferences.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold mb-2">Dietary Preferences</h3>
                <div className="flex flex-wrap gap-2">
                  {currentProfile.dietary_preferences.map((pref) => (
                    <Badge key={pref} variant="outline">
                      {pref}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Swipe Actions */}
        <div className="flex justify-center items-center gap-4 mt-6">
          <Button
            size="lg"
            variant="destructive"
            className="rounded-full w-16 h-16 p-0"
            onClick={() => handleSwipe("left")}
          >
            <X className="w-8 h-8" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full w-16 h-16 p-0"
            onClick={() => navigate("/app/restaurants")}
          >
            <ChevronUp className="w-8 h-8" />
          </Button>
          <Button
            size="lg"
            className="rounded-full w-16 h-16 p-0 shadow-glow-primary"
            onClick={() => handleSwipe("right")}
          >
            <Heart className="w-8 h-8" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Swipe;
