import session from "express-session";
import createMemoryStore from "memorystore";
import { InsertUser, User, Workflow, WorkflowRun } from "@shared/schema";

const MemoryStore = createMemoryStore(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createWorkflow(workflow: Omit<Workflow, "id" | "createdAt">): Promise<Workflow>;
  getWorkflow(id: number): Promise<Workflow | undefined>;
  getWorkflowsByUser(userId: number): Promise<Workflow[]>;
  updateWorkflow(id: number, workflow: Partial<Workflow>): Promise<Workflow>;
  deleteWorkflow(id: number): Promise<void>;
  
  createWorkflowRun(run: Omit<WorkflowRun, "id">): Promise<WorkflowRun>;
  getWorkflowRuns(workflowId: number): Promise<WorkflowRun[]>;
  updateWorkflowRun(id: number, run: Partial<WorkflowRun>): Promise<WorkflowRun>;

  sessionStore: session.Store;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private workflows: Map<number, Workflow>;
  private workflowRuns: Map<number, WorkflowRun>;
  public sessionStore: session.Store;
  private currentId: { users: number; workflows: number; runs: number };

  constructor() {
    this.users = new Map();
    this.workflows = new Map();
    this.workflowRuns = new Map();
    this.currentId = { users: 1, workflows: 1, runs: 1 };
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId.users++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createWorkflow(workflow: Omit<Workflow, "id" | "createdAt">): Promise<Workflow> {
    const id = this.currentId.workflows++;
    const newWorkflow: Workflow = {
      ...workflow,
      id,
      createdAt: new Date(),
    };
    this.workflows.set(id, newWorkflow);
    return newWorkflow;
  }

  async getWorkflow(id: number): Promise<Workflow | undefined> {
    return this.workflows.get(id);
  }

  async getWorkflowsByUser(userId: number): Promise<Workflow[]> {
    return Array.from(this.workflows.values()).filter(
      (workflow) => workflow.userId === userId,
    );
  }

  async updateWorkflow(id: number, workflow: Partial<Workflow>): Promise<Workflow> {
    const existing = await this.getWorkflow(id);
    if (!existing) throw new Error("Workflow not found");
    
    const updated = { ...existing, ...workflow };
    this.workflows.set(id, updated);
    return updated;
  }

  async deleteWorkflow(id: number): Promise<void> {
    this.workflows.delete(id);
  }

  async createWorkflowRun(run: Omit<WorkflowRun, "id">): Promise<WorkflowRun> {
    const id = this.currentId.runs++;
    const newRun: WorkflowRun = { ...run, id };
    this.workflowRuns.set(id, newRun);
    return newRun;
  }

  async getWorkflowRuns(workflowId: number): Promise<WorkflowRun[]> {
    return Array.from(this.workflowRuns.values()).filter(
      (run) => run.workflowId === workflowId,
    );
  }

  async updateWorkflowRun(id: number, run: Partial<WorkflowRun>): Promise<WorkflowRun> {
    const existing = this.workflowRuns.get(id);
    if (!existing) throw new Error("Workflow run not found");
    
    const updated = { ...existing, ...run };
    this.workflowRuns.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
