import { Outlet, Link, useLocation } from "react-router-dom";
import { Home, Users, MapPin, MessageCircle, User } from "lucide-react";
import { cn } from "@/lib/utils";

const AppLayout = () => {
  const location = useLocation();

  const navItems = [
    { path: "/app/feed", icon: Home, label: "Feed" },
    { path: "/app/swipe", icon: Users, label: "Swipe" },
    { path: "/app/restaurants", icon: MapPin, label: "Places" },
    { path: "/app/matches", icon: MessageCircle, label: "Matches" },
    { path: "/app/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Outlet />
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex justify-around items-center h-16">
            {navItems.map(({ path, icon: Icon, label }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={cn(
                    "flex flex-col items-center justify-center flex-1 h-full transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="w-6 h-6 mb-1" />
                  <span className="text-xs font-medium">{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default AppLayout;
