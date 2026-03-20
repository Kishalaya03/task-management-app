"use client";

import { useState } from "react";
import {
  useTasks,
  useCreateTask,
  useUpdateTask,
  useDeleteTask,
  useToggleTask,
} from "@/hooks/useTasks";
import TaskCard from "./TaskCard";
import TaskFiltersComponent from "./TaskFilters";
import TaskForm from "./TaskForm";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { Task, TaskFilters } from "@/types";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";

export default function TaskList() {
  const [filters, setFilters] = useState<TaskFilters>({
    page: 1,
    limit: 9,
  });
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const { data, isLoading, isError } = useTasks(filters);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();
  const toggleTask = useToggleTask();

  const handleCreate = async (taskData: Partial<Task>) => {
    await createTask.mutateAsync(taskData);
    setIsCreateOpen(false);
  };

  const handleUpdate = async (taskData: Partial<Task>) => {
    if (!editingTask) return;
    await updateTask.mutateAsync({ id: editingTask.id, ...taskData });
    setEditingTask(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteTask.mutate(id);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {data?.total ?? 0} task{data?.total !== 1 ? "s" : ""} total
          </p>
        </div>
        <Button
          onClick={() => setIsCreateOpen(true)}
          className="flex items-center gap-2"
        >
          <Plus size={16} />
          New Task
        </Button>
      </div>

      <TaskFiltersComponent filters={filters} onChange={setFilters} />

      {isLoading ? (
        <div className="text-center py-16 text-gray-400">Loading tasks...</div>
      ) : isError ? (
        <div className="text-center py-16 text-red-400">
          Failed to load tasks
        </div>
      ) : data?.items?.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">No tasks found</p>
          <p className="text-gray-300 text-sm mt-1">
            Create your first task to get started
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data?.items?.map((task: Task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={setEditingTask}
              onDelete={handleDelete}
              onToggle={(id) => toggleTask.mutate(id)}
            />
          ))}
        </div>
      )}

      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-2">
          <button
            onClick={() =>
              setFilters((f) => ({ ...f, page: (f.page ?? 1) - 1 }))
            }
            disabled={(filters.page ?? 1) <= 1}
            className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-sm text-gray-600">
            Page {data.page} of {data.totalPages}
          </span>
          <button
            onClick={() =>
              setFilters((f) => ({ ...f, page: (f.page ?? 1) + 1 }))
            }
            disabled={(filters.page ?? 1) >= data.totalPages}
            className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create New Task"
      >
        <TaskForm
          onSubmit={handleCreate}
          onCancel={() => setIsCreateOpen(false)}
          isLoading={createTask.isPending}
        />
      </Modal>

      <Modal
        isOpen={!!editingTask}
        onClose={() => setEditingTask(null)}
        title="Edit Task"
      >
        <TaskForm
          task={editingTask ?? undefined}
          onSubmit={handleUpdate}
          onCancel={() => setEditingTask(null)}
          isLoading={updateTask.isPending}
        />
      </Modal>
    </div>
  );
}
