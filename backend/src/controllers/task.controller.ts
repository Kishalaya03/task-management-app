import { Response, NextFunction } from "express";
import * as taskService from "../services/task.service";
import { sendSuccess, sendCreated, sendError } from "../utils/response";
import { AuthRequest, TaskQueryOptions } from "../types";
import { config } from "../config/env";

export async function getTasks(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const {
      page = "1",
      limit = "10",
      status,
      search,
      priority,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = req.query as Record<string, string>;

    const parsedLimit = Math.min(
      parseInt(limit, 10),
      config.pagination.maxLimit,
    );

    const options: TaskQueryOptions = {
      page: parseInt(page, 10),
      limit: parsedLimit,
      status,
      search,
      priority,
      sortBy,
      sortOrder: sortOrder as "asc" | "desc",
    };

    const result = await taskService.getTasks(req.user!.id, options);
    sendSuccess(res, "Tasks retrieved", result);
  } catch (error) {
    next(error);
  }
}

export async function getTask(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id = String(req.params.id);
    const task = await taskService.getTaskById(id, req.user!.id);
    sendSuccess(res, "Task retrieved", task);
  } catch (error: unknown) {
    if (error instanceof Error && error.message === "TASK_NOT_FOUND") {
      sendError(res, "Task not found", 404);
      return;
    }
    next(error);
  }
}

export async function createTask(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const task = await taskService.createTask(req.user!.id, req.body);
    sendCreated(res, "Task created", task);
  } catch (error) {
    next(error);
  }
}

export async function updateTask(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id = String(req.params.id);
    const task = await taskService.updateTask(id, req.user!.id, req.body);
    sendSuccess(res, "Task updated", task);
  } catch (error: unknown) {
    if (error instanceof Error && error.message === "TASK_NOT_FOUND") {
      sendError(res, "Task not found", 404);
      return;
    }
    next(error);
  }
}

export async function deleteTask(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id = String(req.params.id);
    await taskService.deleteTask(id, req.user!.id);
    sendSuccess(res, "Task deleted");
  } catch (error: unknown) {
    if (error instanceof Error && error.message === "TASK_NOT_FOUND") {
      sendError(res, "Task not found", 404);
      return;
    }
    next(error);
  }
}

export async function toggleTask(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id = String(req.params.id);
    const task = await taskService.toggleTaskStatus(id, req.user!.id);
    sendSuccess(res, `Task status updated to ${task.status}`, task);
  } catch (error: unknown) {
    if (error instanceof Error && error.message === "TASK_NOT_FOUND") {
      sendError(res, "Task not found", 404);
      return;
    }
    next(error);
  }
}
