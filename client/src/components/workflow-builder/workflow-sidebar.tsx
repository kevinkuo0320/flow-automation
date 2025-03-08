import { Card } from "@/components/ui/card";

const nodeTypes = [
  { type: "start", label: "Start" },
  { type: "end", label: "End" },
  { type: "email", label: "Send Email" },
  { type: "condition", label: "Condition" },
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
    <div className="w-64 border-r p-4">
      <h3 className="font-semibold mb-4">Nodes</h3>
      <div className="space-y-2">
        {nodeTypes.map((node) => (
          <Card
            key={node.type}
            className="p-3 cursor-move"
            draggable
            onDragStart={(e) => onDragStart(e, node.type)}
          >
            {node.label}
          </Card>
        ))}
      </div>
    </div>
  );
}
