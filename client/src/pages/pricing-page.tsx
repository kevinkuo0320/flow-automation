import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import PaymentModal from "@/components/PaymentModal";
import { useLocation } from "wouter";
export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [, setLocation] = useLocation();


  const plans = [
    {
      name: "Basic",
      price: "$29",
      description: "Perfect for small businesses just getting started",
      features: [
        "5 Active Workflows",
        "Basic Automation Tasks",
        "Email Support",
        "Standard Analytics",
      ],
    },
    {
      name: "Professional",
      price: "$79",
      description: "Ideal for growing businesses with advanced needs",
      features: [
        "25 Active Workflows",
        "Advanced Automation Tasks",
        "Priority Support",
        "Advanced Analytics",
        "Custom Integrations",
        "Workflow Templates",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations with complex requirements",
      features: [
        "Unlimited Workflows",
        "Enterprise-grade Automation",
        "24/7 Dedicated Support",
        "Custom Analytics Dashboard",
        "API Access",
        "SLA Guarantee",
        "Custom Training",
      ],
    },
  ];

  const openModal = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPlan(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Choose Your Plan</h1>
          <p className="text-xl text-muted-foreground">
            Select the perfect plan for your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative ${plan.popular
                ? "border-primary shadow-lg scale-105"
                : "border-border"
                }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.price !== "Custom" && (
                    <span className="text-muted-foreground">/month</span>
                  )}
                </div>
                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() =>
                    plan.price === "Custom" ? console.log("Contact Sales") :
                      plan.price === "$79" ?
                        openModal(plan) :
                        setLocation("/auth")
                  }
                >
                  {plan.price === "Custom" ? "Contact Sales" :
                    plan.price === "$79" ?
                      "Pay with card" :
                      "Start Free Trial"
                  }
                </Button>
              </CardFooter>
              {plan.price === "$79" && (
                <Card>
                  <CardFooter>
                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => setLocation("/auth")}
                    >
                      Pay with Crypto
                    </Button>
                  </CardFooter>
                </Card>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal isOpen={isModalOpen} closeModal={closeModal} plan={selectedPlan} />
    </div>
  );
}
