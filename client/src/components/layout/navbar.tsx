import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { LogOut } from "lucide-react";

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const { user, logoutMutation } = useAuth();

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 
              className="text-2xl font-bold cursor-pointer" 
              onClick={() => setLocation("/")}
            >
              kkFlow AI
            </h1>
            <div className="hidden md:flex items-center gap-6">
              <Button 
                variant="link" 
                onClick={() => setLocation("/")}
                className={location === "/" ? "text-primary" : ""}
              >
                Home
              </Button>
              <Button 
                variant="link" 
                onClick={() => setLocation("/pricing")}
                className={location === "/pricing" ? "text-primary" : ""}
              >
                Pricing
              </Button>
              <Button 
                variant="link" 
                onClick={() => setLocation("/about")}
                className={location === "/about" ? "text-primary" : ""}
              >
                About 
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span>Welcome, {user.username}!</span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setLocation("/dashboard")}
                >
                  Dashboard
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => logoutMutation.mutate()}
                  disabled={logoutMutation.isPending}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="ghost"
                  onClick={() => setLocation("/auth")}
                >
                  Login
                </Button>
                <Button 
                  onClick={() => setLocation("/pricing")}
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
