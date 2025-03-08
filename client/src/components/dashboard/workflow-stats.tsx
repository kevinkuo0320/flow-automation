import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, CheckCircle, Clock, XCircle } from "lucide-react";
import { Workflow } from "@shared/schema";

interface WorkflowStatsProps {
  workflows: Workflow[];
}

export default function WorkflowStats({ workflows }: WorkflowStatsProps) {
  const activeWorkflows = workflows.filter((w) => w.isActive).length;
  const totalWorkflows = workflows.length;

  const stats = [
    {
      title: "Total Workflows",
      value: totalWorkflows,
      icon: Activity,
      description: "Total number of workflows",
    },
    {
      title: "Active Workflows",
      value: activeWorkflows,
      icon: CheckCircle,
      description: "Currently active workflows",
    },
    {
      title: "Inactive Workflows",
      value: totalWorkflows - activeWorkflows,
      icon: XCircle,
      description: "Currently inactive workflows",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
