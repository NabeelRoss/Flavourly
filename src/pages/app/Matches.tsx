import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Match {
  id: string;
  created_at: string;
  profile: {
    id: string;
    full_name: string;
    favorite_cuisines: string[];
  };
}

const Matches = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("matches")
        .select(`
          id,
          created_at,
          user1_id,
          user2_id
        `)
        .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`);

      if (error) throw error;

      // Fetch profile data for matched users
      const matchesWithProfiles = await Promise.all(
        (data || []).map(async (match) => {
          const otherUserId = match.user1_id === user.id ? match.user2_id : match.user1_id;
          const { data: profile } = await supabase
            .from("profiles")
            .select("id, full_name, favorite_cuisines")
            .eq("id", otherUserId)
            .single();

          return {
            id: match.id,
            created_at: match.created_at,
            profile: profile || { id: otherUserId, full_name: "Unknown", favorite_cuisines: [] },
          };
        })
      );

      setMatches(matchesWithProfiles);
    } catch (error: any) {
      toast.error("Failed to load matches");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Loading matches...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-3xl font-bold mb-6">Your Matches</h1>
      
      {matches.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">No matches yet. Keep swiping!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {matches.map((match) => (
            <Card key={match.id} className="hover:scale-105 transition-transform cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="text-xl">
                    {match.profile.full_name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{match.profile.full_name}</h3>
                  {match.profile.favorite_cuisines.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {match.profile.favorite_cuisines.slice(0, 3).map((cuisine) => (
                        <Badge key={cuisine} variant="secondary">
                          {cuisine}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  {new Date(match.created_at).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Matches;
