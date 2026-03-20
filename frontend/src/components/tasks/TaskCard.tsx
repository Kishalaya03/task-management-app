"use client";

import { Task } from "@/types";
import {
  formatDate,
  getStatusColor,
  getPriorityColor,
  getStatusLabel,
} from "@/lib/utils";
import { Pencil, Trash2, RefreshCw, Calendar } from "lucide-react";

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

export default function TaskCard({ task, onEdit, onDelete, onToggle }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3
          className={`font-medium text-gray-900 flex-1 ${
            task.status === "COMPLETED" ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </h3>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => onToggle(task.id)}
            title="Toggle status"
            className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors"
          >
            <RefreshCw size={14} />
          </button>
          <button
            onClick={() => onEdit(task)}
            title="Edit task"
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            title="Delete task"
            className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStatusColor(task.status)}`}
          >
            {getStatusLabel(task.status)}
          </span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${getPriorityColor(task.priority)}`}
          >
            {task.priority}
          </span>
        </div>
        {task.dueDate && (
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Calendar size={12} />
            {formatDate(task.dueDate)}
          </div>
        )}
      </div>
    </div>
  );
}
