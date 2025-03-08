import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import WorkflowBuilder from "../components/workflow-builder/workflow-canvas";
import WorkflowList from "../components/dashboard/workflow-list";
import WorkflowStats from "../components/dashboard/workflow-stats";
import { Workflow } from "@shared/schema";

export default function HomePage() {
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  const { data: workflows = [] } = useQuery<Workflow[]>({
    queryKey: ["/api/workflows"],
  });

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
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

      <div className="grid gap-6 mb-8">
        <WorkflowStats workflows={workflows} />
      </div>

      <WorkflowList workflows={workflows} />
    </main>
  );
}