import { Card } from "@/components/ui/card";
import {
  Play,
  GitBranch,
  Repeat,
  Globe,
  FileText,
  Database,
  Bell,
  UserCheck,
  Webhook
} from "lucide-react";

const nodeTypes = [
  { type: "trigger", label: "Trigger", icon: Play, description: "Starts workflow when an event occurs" },
  { type: "condition", label: "Condition", icon: GitBranch, description: "IF/ELSE routing based on conditions" },
  { type: "loop", label: "Loop", icon: Repeat, description: "Iterate over multiple items" },
  { type: "apiCall", label: "API Call", icon: Globe, description: "Call external APIs" },
  { type: "dataExtraction", label: "Data Extraction", icon: FileText, description: "OCR/NLP to extract data" },
  { type: "databaseQuery", label: "Database Query", icon: Database, description: "Query or update database" },
  { type: "notification", label: "Notification", icon: Bell, description: "Send alerts via email, Slack, etc." },
  { type: "humanApproval", label: "Human Approval", icon: UserCheck, description: "Pause for manual approval" },
  { type: "webhookTrigger", label: "Webhook Trigger", icon: Webhook, description: "Listen for external events" },
];

export default function WorkflowSidebar() {
  const onDragStart = (
    event: React.DragEvent<HTMLDivElement>,
    nodeType: string
  ) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="w-64 border-r p-4 flex flex-col max-h-[600px]">
      <h3 className="font-semibold mb-4">Nodes</h3>
      <div className="space-y-2 overflow-y-auto flex-grow pr-1">
        {nodeTypes.map((node) => (
          <Card
            key={node.type}
            className="p-3 cursor-move hover:bg-gray-50"
            draggable
            onDragStart={(e) => onDragStart(e, node.type)}
          >
            <div className="flex items-center gap-2">
              <node.icon className="h-4 w-4" />
              <span className="font-medium">{node.label}</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">{node.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}