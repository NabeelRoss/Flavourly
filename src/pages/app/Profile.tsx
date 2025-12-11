import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LogOut } from "lucide-react";
import { toast } from "sonner";

interface Profile {
  full_name: string;
  bio: string | null;
  favorite_cuisines: string[];
  dietary_preferences: string[];
  top_dishes: string[];
}

const Profile = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error: any) {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Profile not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <Card>
        <CardHeader className="text-center">
          <Avatar className="w-32 h-32 mx-auto mb-4">
            <AvatarFallback className="text-5xl">
              {profile.full_name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <CardTitle className="text-3xl">{profile.full_name}</CardTitle>
          {profile.bio && (
            <p className="text-muted-foreground mt-2">{profile.bio}</p>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          {profile.favorite_cuisines.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Favorite Cuisines</h3>
              <div className="flex flex-wrap gap-2">
                {profile.favorite_cuisines.map((cuisine) => (
                  <Badge key={cuisine}>{cuisine}</Badge>
                ))}
              </div>
            </div>
          )}

          {profile.top_dishes.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Top Dishes</h3>
              <div className="flex flex-wrap gap-2">
                {profile.top_dishes.map((dish) => (
                  <Badge key={dish} variant="secondary">
                    {dish}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {profile.dietary_preferences.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Dietary Preferences</h3>
              <div className="flex flex-wrap gap-2">
                {profile.dietary_preferences.map((pref) => (
                  <Badge key={pref} variant="outline">
                    {pref}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <Button
            variant="destructive"
            className="w-full"
            onClick={handleSignOut}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;
