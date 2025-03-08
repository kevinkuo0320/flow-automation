import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import WorkflowBuilder from "../components/workflow-builder/workflow-canvas";
import WorkflowList from "../components/dashboard/workflow-list";
import WorkflowStats from "../components/dashboard/workflow-stats";
import WelcomeWidget from "../components/dashboard/welcome-widget";
import { Workflow } from "@shared/schema";

export default function HomePage() {
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  const { data: workflows = [] } = useQuery<Workflow[]>({
    queryKey: ["/api/workflows"],
  });

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="grid gap-6">
        <WelcomeWidget workflows={workflows} />

        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold">Workflows</h2>
          <Dialog open={isBuilderOpen} onOpenChange={setIsBuilderOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Workflow
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[90vw] w-[90vw] h-[80vh]">
              <WorkflowBuilder onSave={() => setIsBuilderOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>

        <WorkflowStats workflows={workflows} />
        <WorkflowList workflows={workflows} />
      </div>
    </main>
  );
}