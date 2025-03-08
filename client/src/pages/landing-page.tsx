import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import {
  ArrowRight,
  LayoutDashboard,
  Bot,
  Workflow,
  Zap,
} from "lucide-react";

export default function LandingPage() {
  const [, setLocation] = useLocation();

  const features = [
    {
      title: "Visual Workflow Builder",
      description:
        "Design complex business processes with our intuitive drag-and-drop interface",
      icon: Workflow,
    },
    {
      title: "Process Automation",
      description:
        "Automate repetitive tasks and streamline your business operations",
      icon: Bot,
    },
    {
      title: "Real-time Monitoring",
      description: "Track and analyze your workflows with comprehensive dashboards",
      icon: LayoutDashboard,
    },
    {
      title: "Instant Integration",
      description:
        "Connect with your favorite tools and services seamlessly",
      icon: Zap,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative">
        <div className="container mx-auto px-4 py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Business Process Automation Platform
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Streamline your operations, automate workflows, and boost
              productivity with our powerful BPA solution.
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setLocation("/pricing")}
                className="group"
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-muted/50 py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Powerful Features for Your Business
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-background p-6 rounded-lg shadow-sm"
              >
                <feature.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl text-muted-foreground mb-8">
          Join thousands of businesses that trust our platform for their automation
          needs.
        </p>
        <Button size="lg" onClick={() => setLocation("/pricing")}>
          Start Free Trial
        </Button>
      </div>
    </div>
  );
}