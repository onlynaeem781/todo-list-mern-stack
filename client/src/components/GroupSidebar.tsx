import { useState } from "react";
import type { Group } from "../types/todo";

type GroupSidebarProps = {
  groups: Group[];
  selectedGroupId: string | null;
  onSelectGroup: (groupId: string | null) => void;
  onCreateGroup: (name: string) => Promise<void>;
  onUpdateGroup: (id: string, name: string) => Promise<void>;
  onDeleteGroup: (id: string) => Promise<void>;
};

const GroupSidebar = ({
  groups,
  selectedGroupId,
  onSelectGroup,
  onCreateGroup,
  onUpdateGroup,
  onDeleteGroup,
}: GroupSidebarProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmitNew = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newGroupName.trim();
    if (!trimmed) return;
    setLoading(true);
    try {
      await onCreateGroup(trimmed);
      setNewGroupName("");
      setIsAdding(false);
    } finally {
      setLoading(false);
    }
  };

  const handleStartEdit = (group: Group) => {
    setEditingId(group._id);
    setEditName(group.name);
  };

  const handleSubmitEdit = async (id: string) => {
    const trimmed = editName.trim();
    if (!trimmed) {
      setEditingId(null);
      return;
    }
    setLoading(true);
    try {
      await onUpdateGroup(id, trimmed);
      setEditingId(null);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (loading) return;
    setLoading(true);
    try {
      await onDeleteGroup(id);
      if (selectedGroupId === id) onSelectGroup(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDownEdit = (e: React.KeyboardEvent, id: string) => {
    if (e.key === "Enter") handleSubmitEdit(id);
    if (e.key === "Escape") {
      setEditName("");
      setEditingId(null);
    }
  };

  return (
    <aside
      className="flex w-64 flex-shrink-0 flex-col rounded-2xl border border-slate-200/80 bg-white/90 shadow-lg shadow-slate-200/50 backdrop-blur"
      aria-label="Groups"
    >
      <div className="border-b border-slate-100 px-4 py-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Groups
        </h2>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-2">
        <button
          type="button"
          onClick={() => onSelectGroup(null)}
          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
            selectedGroupId === null
              ? "bg-indigo-100 text-indigo-800"
              : "text-slate-700 hover:bg-slate-100"
          }`}
          aria-label="View all tasks"
          aria-current={selectedGroupId === null ? "true" : undefined}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-200/80 text-slate-600"
            aria-hidden
          >
            ∞
          </span>
          All tasks
        </button>

        {groups.map((group) => (
          <div
            key={group._id}
            className={`group flex items-center gap-2 rounded-xl px-2 transition ${
              selectedGroupId === group._id ? "bg-indigo-50" : ""
            }`}
          >
            {editingId === group._id ? (
              <div className="flex flex-1 items-center gap-1">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onBlur={() => handleSubmitEdit(group._id)}
                  onKeyDown={(e) => handleKeyDownEdit(e, group._id)}
                  autoFocus
                  disabled={loading}
                  className="flex-1 rounded-lg border border-slate-300 px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  aria-label="Edit group name"
                />
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onSelectGroup(group._id)}
                  className={`flex flex-1 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                    selectedGroupId === group._id
                      ? "bg-indigo-100 text-indigo-800"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                  aria-label={`View group ${group.name}`}
                  aria-current={selectedGroupId === group._id ? "true" : undefined}
                >
                  <span
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-400 to-indigo-500 text-white text-xs font-bold shadow-sm"
                    aria-hidden
                  >
                    {group.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0 truncate">{group.name}</span>
                </button>
                <div className="flex items-center gap-0.5 opacity-0 transition group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => handleStartEdit(group)}
                    disabled={loading}
                    className="rounded p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
                    aria-label={`Rename ${group.name}`}
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleDelete(e, group._id)}
                    disabled={loading}
                    className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50"
                    aria-label={`Delete ${group.name}`}
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </>
            )}
          </div>
        ))}

        {isAdding ? (
          <form onSubmit={handleSubmitNew} className="px-2 pt-1">
            <div className="flex gap-2">
              <input
                type="text"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setIsAdding(false);
                    setNewGroupName("");
                  }
                }}
                placeholder="Group name"
                autoFocus
                disabled={loading}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                aria-label="New group name"
              />
              <button
                type="submit"
                disabled={loading || !newGroupName.trim()}
                className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60"
                aria-label="Create group"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setNewGroupName("");
                }}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Cancel"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="mx-2 mt-1 flex items-center gap-3 rounded-xl border-2 border-dashed border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="New group"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-dashed border-slate-300 text-slate-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </span>
            New group
          </button>
        )}
      </nav>
    </aside>
  );
};

export default GroupSidebar;
