import prisma from "../config/database";
import { TaskStatus, Priority, Prisma } from "@prisma/client";
import { TaskQueryOptions, PaginatedResponse } from "../types";

interface CreateTaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: Date;
}

interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: Date | null;
}

export async function getTasks(
  userId: string,
  options: TaskQueryOptions,
): Promise<PaginatedResponse<unknown>> {
  const {
    page = 1,
    limit = 10,
    status,
    search,
    priority,
    sortBy = "createdAt",
    sortOrder = "desc",
  } = options;

  const skip = (page - 1) * limit;

  const where: Prisma.TaskWhereInput = {
    userId,
    ...(status && { status: status as TaskStatus }),
    ...(priority && { priority: priority as Priority }),
    ...(search && {
      title: { contains: search },
    }),
  };

  const [total, items] = await Promise.all([
    prisma.task.count({ where }),
    prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
    }),
  ]);

  return {
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

export async function getTaskById(taskId: string, userId: string) {
  const task = await prisma.task.findFirst({
    where: { id: taskId, userId },
  });

  if (!task) throw new Error("TASK_NOT_FOUND");
  return task;
}

export async function createTask(userId: string, input: CreateTaskInput) {
  return await prisma.task.create({
    data: {
      ...input,
      userId,
      dueDate: input.dueDate ? new Date(input.dueDate) : null,
    },
  });
}

export async function updateTask(
  taskId: string,
  userId: string,
  input: UpdateTaskInput,
) {
  await getTaskById(taskId, userId);

  return await prisma.task.update({
    where: { id: taskId },
    data: {
      ...input,
      ...(input.dueDate !== undefined && {
        dueDate: input.dueDate ? new Date(input.dueDate) : null,
      }),
    },
  });
}

export async function deleteTask(
  taskId: string,
  userId: string,
): Promise<void> {
  await getTaskById(taskId, userId);
  await prisma.task.delete({ where: { id: taskId } });
}

export async function toggleTaskStatus(taskId: string, userId: string) {
  const task = await getTaskById(taskId, userId);

  const nextStatus: Record<TaskStatus, TaskStatus> = {
    PENDING: TaskStatus.IN_PROGRESS,
    IN_PROGRESS: TaskStatus.COMPLETED,
    COMPLETED: TaskStatus.PENDING,
  };

  return await prisma.task.update({
    where: { id: taskId },
    data: { status: nextStatus[task.status] },
  });
}
