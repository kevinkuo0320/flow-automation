import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import {
  ArrowRight,
  LayoutDashboard,
  Bot,
  Workflow,
  Zap,
  FileText,
  Receipt,
  CreditCard,
  ClipboardCheck,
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

  const useCases = [
    {
      title: "Automated Invoice Processing",
      problem: "Companies receive thousands of invoices via email, PDFs, or paper, requiring manual data entry into accounting systems.",
      solution: [
        "AI-driven OCR extracts invoice details",
        "System validates data against purchase orders",
        "Automates payment scheduling",
        "Sends approval requests via Slack or email"
      ],
      impact: [
        "Reduces data entry errors by 80%",
        "Speeds up processing from 3 days to minutes",
        "Ensures compliance with policies"
      ],
      icon: FileText,
    },
    {
      title: "Expense Report Automation",
      problem: "Employees submit expense reports manually, requiring finance teams to verify receipts, categorize expenses, and approve reimbursements.",
      solution: [
        "AI reads and categorizes receipts automatically",
        "Auto-fills details into expense systems",
        "Flags potential fraud",
        "Smart approval routing"
      ],
      impact: [
        "Cuts processing time by 70%",
        "Improves compliance with fraud detection"
      ],
      icon: Receipt,
    },
    {
      title: "Smart Inventory Replenishment",
      problem: "Retailers manually track stock and reorder supplies, leading to inefficiencies.",
      solution: [
        "AI analyzes historical sales data",
        "Automatic purchase order creation",
        "Smart alerts for inventory issues"
      ],
      impact: [
        "Reduces inventory costs by 20%",
        "Prevents stockout-related losses"
      ],
      icon: CreditCard,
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

      {/* Use Cases Section */}
      <div className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            Real-World Use Cases
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-12">
            Discover how businesses are transforming with our automation solutions
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="bg-card rounded-xl p-6 shadow-lg border border-border/50 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <useCase.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{useCase.title}</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2">The Challenge</h4>
                    <p className="text-sm">{useCase.problem}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2">Our Solution</h4>
                    <ul className="text-sm space-y-1">
                      {useCase.solution.map((item, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <ClipboardCheck className="w-4 h-4 text-primary flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2">Business Impact</h4>
                    <ul className="text-sm space-y-1">
                      {useCase.impact.map((item, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-primary flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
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