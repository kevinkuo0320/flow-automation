import { FC } from "react";
import { Handle, Position } from "reactflow";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface NodeData {
  label: string;
  config?: Record<string, any>;
}

const baseNodeStyle = "min-w-[200px] shadow-lg";

export const StartNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-green-50 border-green-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm">Start</CardTitle>
    </CardHeader>
    <Handle type="source" position={Position.Bottom} />
  </Card>
);

export const EndNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-red-50 border-red-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm">End</CardTitle>
    </CardHeader>
    <Handle type="target" position={Position.Top} />
  </Card>
);

export const EmailNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={baseNodeStyle}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm">Send Email</CardTitle>
    </CardHeader>
    <CardContent className="p-3">
      <div className="space-y-2">
        <div>
          <Label>To</Label>
          <Input size="sm" defaultValue={data.config?.to} />
        </div>
        <div>
          <Label>Subject</Label>
          <Input size="sm" defaultValue={data.config?.subject} />
        </div>
      </div>
    </CardContent>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
  </Card>
);

export const ConditionNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-blue-50 border-blue-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm">Condition</CardTitle>
    </CardHeader>
    <CardContent className="p-3">
      <div>
        <Label>Expression</Label>
        <Input size="sm" defaultValue={data.config?.expression} />
      </div>
    </CardContent>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} id="true" />
    <Handle
      type="source"
      position={Position.Right}
      id="false"
      style={{ top: "50%" }}
    />
  </Card>
);

export const nodeTypes = {
  start: StartNode,
  end: EndNode,
  email: EmailNode,
  condition: ConditionNode,
};
