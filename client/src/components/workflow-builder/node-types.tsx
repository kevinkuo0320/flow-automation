
import React, { FC } from "react";
import { Handle, Position } from "reactflow";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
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

type NodeData = {
  config?: any;
};

const baseNodeStyle = "min-w-[200px] shadow-lg";

export const TriggerNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-purple-50 border-purple-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm flex items-center gap-2">
        <Play className="h-4 w-4" />
        Trigger
      </CardTitle>
    </CardHeader>
    <CardContent className="p-3">
      <div>
        <Label>Event Type</Label>
        <Input size="sm" defaultValue={data.config?.eventType} />
      </div>
    </CardContent> 
    <Handle type="source" position={Position.Right}  style={{ background: '#a', height: "10px", width: "10px"}}/>
  </Card>
);

export const ConditionNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-blue-50 border-blue-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm flex items-center gap-2">
        <GitBranch className="h-4 w-4" />
        Condition
      </CardTitle>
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

export const LoopNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-green-50 border-green-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm flex items-center gap-2">
        <Repeat className="h-4 w-4" />
        Loop
      </CardTitle>
    </CardHeader>
    <CardContent className="p-3">
      <div>
        <Label>Collection</Label>
        <Input size="sm" defaultValue={data.config?.collection} />
      </div>
    </CardContent>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
  </Card>
);

export const ApiCallNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-yellow-50 border-yellow-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm flex items-center gap-2">
        <Globe className="h-4 w-4" />
        API Call
      </CardTitle>
    </CardHeader>
    <CardContent className="p-3">
      <div className="space-y-2">
        <div>
          <Label>URL</Label>
          <Input size="sm" defaultValue={data.config?.url} />
        </div>
        <div>
          <Label>Method</Label>
          <Input size="sm" defaultValue={data.config?.method || "GET"} />
        </div>
      </div>
    </CardContent>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
  </Card>
);

export const DataExtractionNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-indigo-50 border-indigo-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm flex items-center gap-2">
        <FileText className="h-4 w-4" />
        Data Extraction
      </CardTitle>
    </CardHeader>
    <CardContent className="p-3">
      <div>
        <Label>Source Type</Label>
        <Input size="sm" defaultValue={data.config?.sourceType || "PDF"} />
      </div>
    </CardContent>
    <Handle type="source" position={Position.Right}  style={{ background: '#a', height: "10px", width: "10px"}}/>
    <Handle type="target" position={Position.Left}  style={{ background: '#a', height: "10px", width: "10px"}}/>
  </Card>
);

export const DatabaseQueryNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-cyan-50 border-cyan-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm flex items-center gap-2">
        <Database className="h-4 w-4" />
        Database Query
      </CardTitle>
    </CardHeader>
    <CardContent className="p-3">
      <div>
        <Label>Query</Label>
        <Input size="sm" defaultValue={data.config?.query} />
      </div>
    </CardContent>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
  </Card>
);

export const NotificationNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-pink-50 border-pink-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm flex items-center gap-2">
        <Bell className="h-4 w-4" />
        Notification
      </CardTitle>
    </CardHeader>
    <CardContent className="p-3">
      <div className="space-y-2">
        <div>
          <Label>Channel</Label>
          <Input size="sm" defaultValue={data.config?.channel || "Email"} />
        </div>
        <div>
          <Label>Recipient</Label>
          <Input size="sm" defaultValue={data.config?.recipient} />
        </div>
      </div>
    </CardContent>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
  </Card>
);

export const HumanApprovalNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-orange-50 border-orange-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm flex items-center gap-2">
        <UserCheck className="h-4 w-4" />
        Human Approval
      </CardTitle>
    </CardHeader>
    <CardContent className="p-3">
      <div>
        <Label>Approver</Label>
        <Input size="sm" defaultValue={data.config?.approver} />
      </div>
    </CardContent>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
  </Card>
);

export const WebhookTriggerNode: FC<{ data: NodeData }> = ({ data }) => (
  <Card className={`${baseNodeStyle} bg-violet-50 border-violet-200`}>
    <CardHeader className="p-3">
      <CardTitle className="text-sm flex items-center gap-2">
        <Webhook className="h-4 w-4" />
        Webhook Trigger
      </CardTitle>
    </CardHeader>
    <CardContent className="p-3">
      <div>
        <Label>Webhook URL</Label>
        <Input size="sm" defaultValue={data.config?.webhookUrl} />
      </div>
    </CardContent>
    <Handle type="source" position={Position.Bottom} />
  </Card>
);

export const nodeTypes = {
  trigger: TriggerNode,
  condition: ConditionNode,
  loop: LoopNode,
  apiCall: ApiCallNode,
  dataExtraction: DataExtractionNode,
  databaseQuery: DatabaseQueryNode,
  notification: NotificationNode,
  humanApproval: HumanApprovalNode,
  webhookTrigger: WebhookTriggerNode,
};
