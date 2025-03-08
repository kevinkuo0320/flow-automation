
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Link } from "wouter";
import { Building, Globe, Mail, MapPin, Phone, FileText, MessageSquare } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto py-8">
       <main className="container mx-auto py-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">kkFlow AI</h1>
        <p className="text-xl text-muted-foreground mb-8">
          <span className="font-semibold">– AI-Powered Business Automation</span> 
        </p>
        <p className="text-xl mb-12 font-semibold">🚀 Streamline. Automate. Accelerate.</p>
        
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Company Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                kkFlow is an innovative SaaS company that provides AI-powered business process automation (BPA) solutions for small and medium-sized enterprises (SMEs). Our platform features an intuitive drag-and-drop workflow builder, allowing businesses to automate data entry, customer service, finance, HR, inventory management, and more—without coding.
              </p>
              <p>
                By integrating Artificial Intelligence (AI), Machine Learning (ML), and Robotic Process Automation (RPA), kkFlow helps businesses reduce operational costs, minimize errors, and increase productivity.
              </p>
              <h3 className="text-lg font-semibold mt-6">Our Mission</h3>
              <p>
                To empower businesses with accessible, intelligent, and scalable automation tools that eliminate repetitive tasks, optimize workflows, and drive operational efficiency.
              </p>
              <h3 className="text-lg font-semibold mt-6">Our Core Values</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li><span className="font-semibold">Innovation</span> – Using the latest AI advancements to simplify automation.</li>
                <li><span className="font-semibold">Simplicity</span> – Making automation user-friendly for businesses of all sizes.</li>
                <li><span className="font-semibold">Efficiency</span> – Eliminating redundant tasks to save time and resources.</li>
                <li><span className="font-semibold">Scalability</span> – Ensuring businesses can grow without increasing operational overhead.</li>
                <li><span className="font-semibold">Security & Compliance</span> – Providing enterprise-level data protection and regulatory compliance.</li>
              </ul>
              <div className="flex items-center gap-2 mt-4">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <a href="https://www.kkflow.com" className="text-primary hover:underline">www.kkflow.com</a>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a href="mailto:contact@kkflow.com" className="text-primary hover:underline">contact@kkflow.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Website</p>
                    <a href="https://www.kkflow.com" className="text-primary hover:underline">www.kkflow.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Headquarters</p>
                    <p>San Francisco, USA</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  What We Offer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-semibold">✅</span>
                    <span><span className="font-medium">No-Code Workflow Automation</span> – Drag-and-drop workflow builder for easy process automation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-semibold">✅</span>
                    <span><span className="font-medium">AI-Powered Efficiency</span> – NLP-driven chatbots, document OCR, and predictive analytics.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-semibold">✅</span>
                    <span><span className="font-medium">Seamless Integrations</span> – Connect to CRM, ERP, accounting software, messaging apps, and cloud storage.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-semibold">✅</span>
                    <span><span className="font-medium">Enterprise-Grade Security</span> – Data encryption, role-based access control (RBAC), and compliance support.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-semibold">✅</span>
                    <span><span className="font-medium">Custom AI Solutions</span> – Train AI models for tailored business needs.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Industries We Serve
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 border rounded-md">
                  <h3 className="font-semibold flex items-center gap-2">
                    <span className="text-primary">🚀</span> Finance & Accounting
                  </h3>
                  <p className="text-sm text-muted-foreground">Automate invoice processing, payroll, and financial reporting.</p>
                </div>
                <div className="p-4 border rounded-md">
                  <h3 className="font-semibold flex items-center gap-2">
                    <span className="text-primary">🚀</span> E-Commerce & Retail
                  </h3>
                  <p className="text-sm text-muted-foreground">Manage orders, inventory, and customer interactions with AI.</p>
                </div>
                <div className="p-4 border rounded-md">
                  <h3 className="font-semibold flex items-center gap-2">
                    <span className="text-primary">🚀</span> Customer Support
                  </h3>
                  <p className="text-sm text-muted-foreground">Use AI chatbots & ticket automation for improved response times.</p>
                </div>
                <div className="p-4 border rounded-md">
                  <h3 className="font-semibold flex items-center gap-2">
                    <span className="text-primary">🚀</span> Human Resources
                  </h3>
                  <p className="text-sm text-muted-foreground">Streamline onboarding, payroll, and performance management.</p>
                </div>
                <div className="p-4 border rounded-md">
                  <h3 className="font-semibold flex items-center gap-2">
                    <span className="text-primary">🚀</span> Supply Chain & Logistics
                  </h3>
                  <p className="text-sm text-muted-foreground">Automate stock tracking, procurement, and shipment coordination.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
