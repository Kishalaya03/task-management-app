"use client";

import { Search, X } from "lucide-react";
import type { TaskFilters } from "@/types";

interface Props {
  filters: TaskFilters;
  onChange: (filters: TaskFilters) => void;
}

export default function TaskFilters({ filters, onChange }: Props) {
  const update = (key: keyof TaskFilters, value: string) => {
    onChange({ ...filters, [key]: value || undefined, page: 1 });
  };

  const clearAll = () => onChange({ page: 1, limit: 10 });

  const hasFilters = filters.status || filters.priority || filters.search;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-wrap gap-3 items-center">
      <div className="relative flex-1 min-w-[200px]">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search || ""}
          onChange={(e) => update("search", e.target.value)}
          className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <select
        value={filters.status || ""}
        onChange={(e) => update("status", e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="">All Status</option>
        <option value="PENDING">Pending</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="COMPLETED">Completed</option>
      </select>

      <select
        value={filters.priority || ""}
        onChange={(e) => update("priority", e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="">All Priority</option>
        <option value="HIGH">High</option>
        <option value="MEDIUM">Medium</option>
        <option value="LOW">Low</option>
      </select>

      {hasFilters && (
        <button
          onClick={clearAll}
          className="flex items-center gap-1 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <X size={14} />
          Clear
        </button>
      )}
    </div>
  );
}
