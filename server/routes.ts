import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { insertWorkflowSchema } from "@shared/schema";

function ensureAuthenticated(req: Express.Request, res: Express.Response, next: Express.NextFunction) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).send("Unauthorized");
}

export async function registerRoutes(app: Express): Promise<Server> {
  setupAuth(app);

  // Workflow CRUD endpoints
  app.post("/api/workflows", ensureAuthenticated, async (req, res) => {
    try {
      const workflowData = insertWorkflowSchema.parse(req.body);
      const workflow = await storage.createWorkflow({
        ...workflowData,
        userId: req.user!.id,
      });
      res.status(201).json(workflow);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  });

  app.get("/api/workflows", ensureAuthenticated, async (req, res) => {
    const workflows = await storage.getWorkflowsByUser(req.user!.id);
    res.json(workflows);
  });

  app.get("/api/workflows/:id", ensureAuthenticated, async (req, res) => {
    const workflow = await storage.getWorkflow(parseInt(req.params.id));
    if (!workflow) {
      return res.status(404).send("Workflow not found");
    }
    if (workflow.userId !== req.user!.id) {
      return res.status(403).send("Forbidden");
    }
    res.json(workflow);
  });

  app.patch("/api/workflows/:id", ensureAuthenticated, async (req, res) => {
    try {
      const workflow = await storage.getWorkflow(parseInt(req.params.id));
      if (!workflow) {
        return res.status(404).send("Workflow not found");
      }
      if (workflow.userId !== req.user!.id) {
        return res.status(403).send("Forbidden");
      }
      
      const updated = await storage.updateWorkflow(workflow.id, req.body);
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  });

  app.delete("/api/workflows/:id", ensureAuthenticated, async (req, res) => {
    const workflow = await storage.getWorkflow(parseInt(req.params.id));
    if (!workflow) {
      return res.status(404).send("Workflow not found");
    }
    if (workflow.userId !== req.user!.id) {
      return res.status(403).send("Forbidden");
    }
    
    await storage.deleteWorkflow(workflow.id);
    res.sendStatus(204);
  });

  // Workflow execution endpoints
  app.post("/api/workflows/:id/run", ensureAuthenticated, async (req, res) => {
    const workflow = await storage.getWorkflow(parseInt(req.params.id));
    if (!workflow) {
      return res.status(404).send("Workflow not found");
    }
    if (workflow.userId !== req.user!.id) {
      return res.status(403).send("Forbidden");
    }

    const run = await storage.createWorkflowRun({
      workflowId: workflow.id,
      status: "running",
      startedAt: new Date(),
      completedAt: null,
      error: null,
    });

    // Simulate workflow execution
    setTimeout(async () => {
      await storage.updateWorkflowRun(run.id, {
        status: "completed",
        completedAt: new Date(),
      });
    }, 5000);

    res.status(201).json(run);
  });

  app.get("/api/workflows/:id/runs", ensureAuthenticated, async (req, res) => {
    const workflow = await storage.getWorkflow(parseInt(req.params.id));
    if (!workflow) {
      return res.status(404).send("Workflow not found");
    }
    if (workflow.userId !== req.user!.id) {
      return res.status(403).send("Forbidden");
    }

    const runs = await storage.getWorkflowRuns(workflow.id);
    res.json(runs);
  });

  const httpServer = createServer(app);
  return httpServer;
}
