import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star } from "lucide-react";
import { toast } from "sonner";

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  description: string | null;
  rating: number;
  price_range: string | null;
  address: string | null;
}

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const { data, error } = await supabase
        .from("restaurants")
        .select("*")
        .order("rating", { ascending: false });

      if (error) throw error;
      setRestaurants(data || []);
    } catch (error: any) {
      toast.error("Failed to load restaurants");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">Loading restaurants...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">
      <h1 className="text-3xl font-bold mb-6">Discover Restaurants</h1>
      
      <div className="grid md:grid-cols-2 gap-4">
        {restaurants.map((restaurant) => (
          <Card key={restaurant.id} className="hover:scale-105 transition-transform cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-start justify-between">
                <span>{restaurant.name}</span>
                {restaurant.price_range && (
                  <Badge variant="outline">{restaurant.price_range}</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge>{restaurant.cuisine}</Badge>
                {restaurant.rating > 0 && (
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span>{restaurant.rating}</span>
                  </div>
                )}
              </div>
              
              {restaurant.description && (
                <p className="text-sm text-muted-foreground">{restaurant.description}</p>
              )}
              
              {restaurant.address && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{restaurant.address}</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Restaurants;
