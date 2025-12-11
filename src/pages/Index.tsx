import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Utensils, Users, MapPin, Heart } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Flavourly
          </h1>
          <p className="text-2xl md:text-3xl font-semibold mb-4 text-foreground">
            Where Food Lovers Connect
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Swipe, match, and discover amazing restaurants with fellow foodies. 
            It's not dating—it's dining with a community that shares your taste.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth">
              <Button size="lg" className="text-lg px-8 py-6 shadow-glow-primary hover:scale-105 transition-transform">
                Get Started
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Your Social Food Experience
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-card rounded-2xl p-8 text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Swipe & Match</h3>
              <p className="text-muted-foreground">
                Connect with foodies who share your taste. Swipe right to meet, left to skip.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Discover Places</h3>
              <p className="text-muted-foreground">
                Explore restaurants your matches love and find hidden gems together.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Share Experiences</h3>
              <p className="text-muted-foreground">
                Post food pics, reviews, and build your foodie community.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Join Events</h3>
              <p className="text-muted-foreground">
                Attend foodie meetups, restaurant tours, and tasting events.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Find Your Foodie Tribe?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of food lovers connecting over shared tastes
          </p>
          <Link to="/auth">
            <Button size="lg" className="text-lg px-8 py-6 shadow-glow-primary hover:scale-105 transition-transform">
              Join Flavourly
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
