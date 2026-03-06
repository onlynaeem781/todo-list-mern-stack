import { useState } from "react";
import type { Todo, TodoPriority, Group } from "../types/todo";

const PRIORITY_OPTIONS: { value: TodoPriority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const PRIORITY_ROW_CLASSES: Record<TodoPriority, string> = {
  low: "border border-slate-200 border-l-4 border-l-emerald-500 bg-emerald-50/60 hover:border-slate-300 hover:bg-emerald-50",
  medium: "border border-slate-200 bg-white hover:border-slate-300",
  high: "border border-slate-200 border-l-4 border-l-rose-500 bg-rose-50/60 hover:border-slate-300 hover:bg-rose-50",
};

type TodoItemProps = {
  todo: Todo;
  groups: Group[];
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onUpdateTitle: (id: string, title: string) => Promise<void>;
  onUpdatePriority: (id: string, priority: TodoPriority) => Promise<void>;
  onUpdateTodoGroup: (id: string, groupId: string | null) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
};

const TodoItem = ({
  todo,
  groups,
  onToggle,
  onUpdateTitle,
  onUpdatePriority,
  onUpdateTodoGroup,
  onDelete,
}: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await onToggle(todo._id, !todo.completed);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveEdit = async () => {
    const trimmed = editTitle.trim();
    if (trimmed === todo.title || !trimmed) {
      setEditTitle(todo.title);
      setIsEditing(false);
      return;
    }
    setIsLoading(true);
    try {
      await onUpdateTitle(todo._id, trimmed);
      setIsEditing(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSaveEdit();
    if (e.key === "Escape") {
      setEditTitle(todo.title);
      setIsEditing(false);
    }
  };

  const handleDelete = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await onDelete(todo._id);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePriorityChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newPriority = e.target.value as TodoPriority;
    if (newPriority === (todo.priority ?? "medium")) return;
    if (isLoading) return;
    setIsLoading(true);
    try {
      await onUpdatePriority(todo._id, newPriority);
    } finally {
      setIsLoading(false);
    }
  };

  const currentPriority = todo.priority ?? "medium";
  const currentGroupId = todo.group ?? "";

  const handleGroupChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const newGroupId = value === "" ? null : value;
    if (newGroupId === (todo.group ?? null)) return;
    if (isLoading) return;
    setIsLoading(true);
    try {
      await onUpdateTodoGroup(todo._id, newGroupId);
    } finally {
      setIsLoading(false);
    }
  };

  const rowClasses = PRIORITY_ROW_CLASSES[currentPriority];

  return (
    <li
      className={`flex items-center gap-3 rounded-lg px-4 py-3 shadow-sm transition ${rowClasses}`}
      data-testid={`todo-item-${todo._id}`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        disabled={isLoading}
        className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
        tabIndex={0}
      />
      {isEditing ? (
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleSaveEdit}
          onKeyDown={handleKeyDown}
          autoFocus
          disabled={isLoading}
          className="flex-1 rounded border border-slate-300 px-2 py-1 text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          aria-label="Edit todo title"
          tabIndex={0}
        />
      ) : (
        <span
          onClick={() => setIsEditing(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsEditing(true);
            }
          }}
          className={`flex-1 cursor-pointer select-none py-1 ${
            todo.completed
              ? "text-slate-400 line-through"
              : "text-slate-800"
          }`}
          role="button"
          tabIndex={0}
          aria-label={`Edit: ${todo.title}`}
        >
          {todo.title}
        </span>
      )}
      <select
        value={currentPriority}
        onChange={handlePriorityChange}
        disabled={isLoading}
        className="rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50 min-w-[5.5rem]"
        aria-label={`Priority for ${todo.title}`}
        tabIndex={0}
      >
        {PRIORITY_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <select
        value={currentGroupId}
        onChange={handleGroupChange}
        disabled={isLoading}
        className="rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50 min-w-[6rem] max-w-[8rem] truncate"
        aria-label={`Group for ${todo.title}`}
        tabIndex={0}
      >
        <option value="">No group</option>
        {groups.map((g) => (
          <option key={g._id} value={g._id}>
            {g.name}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={handleDelete}
        disabled={isLoading}
        className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50"
        aria-label={`Delete: ${todo.title}`}
        tabIndex={0}
      >
        <span aria-hidden="true">×</span>
      </button>
    </li>
  );
};

export default TodoItem;
