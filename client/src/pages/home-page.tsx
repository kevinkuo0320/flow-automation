import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Plus, LogOut } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import WorkflowBuilder from "../components/workflow-builder/workflow-canvas";
import WorkflowList from "../components/dashboard/workflow-list";
import WorkflowStats from "../components/dashboard/workflow-stats";
import { Workflow } from "@shared/schema";

export default function HomePage() {
  const { user, logoutMutation } = useAuth();
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  const { data: workflows = [] } = useQuery<Workflow[]>({
    queryKey: ["/api/workflows"],
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">BPA Platform</h1>
          <div className="flex items-center gap-4">
            <span>Welcome, {user?.username}!</span>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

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
    </div>
  );
}