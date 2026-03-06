import { useState, useEffect, useCallback } from "react";
import type { Todo, TodoPriority, Group } from "./types/todo";
import * as todoApi from "./api/todos";
import * as groupApi from "./api/groups";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import GroupSidebar from "./components/GroupSidebar";

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTodos = useCallback(async () => {
    setError("");
    try {
      const data = await todoApi.fetchTodos();
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load todos");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadGroups = useCallback(async () => {
    try {
      const data = await groupApi.fetchGroups();
      setGroups(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load groups");
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  useEffect(() => {
    loadGroups();
  }, [loadGroups]);

  const filteredTodos =
    selectedGroupId === null
      ? todos
      : todos.filter((t) => (t.group ?? null) === selectedGroupId);

  const activeTodos = filteredTodos.filter((t) => !t.completed);
  const completedTodos = filteredTodos.filter((t) => t.completed);

  const currentGroup = selectedGroupId
    ? groups.find((g) => g._id === selectedGroupId)
    : null;

  const handleAdd = async (
    title: string,
    priority: TodoPriority = "medium"
  ) => {
    const newTodo = await todoApi.createTodo(
      title,
      priority,
      selectedGroupId
    );
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleToggle = async (id: string, completed: boolean) => {
    const updated = await todoApi.updateTodo(id, { completed });
    setTodos((prev) =>
      prev.map((t) => (t._id === id ? updated : t))
    );
  };

  const handleUpdateTitle = async (id: string, title: string) => {
    const updated = await todoApi.updateTodo(id, { title });
    setTodos((prev) =>
      prev.map((t) => (t._id === id ? updated : t))
    );
  };

  const handleUpdatePriority = async (id: string, priority: TodoPriority) => {
    const updated = await todoApi.updateTodo(id, { priority });
    setTodos((prev) =>
      prev.map((t) => (t._id === id ? updated : t))
    );
  };

  const handleUpdateTodoGroup = async (id: string, groupId: string | null) => {
    const updated = await todoApi.updateTodo(id, { groupId });
    setTodos((prev) =>
      prev.map((t) => (t._id === id ? updated : t))
    );
  };

  const handleDelete = async (id: string) => {
    await todoApi.deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  const handleCreateGroup = async (name: string) => {
    const newGroup = await groupApi.createGroup(name);
    setGroups((prev) => [...prev, newGroup].sort((a, b) => a.order - b.order));
  };

  const handleUpdateGroup = async (id: string, name: string) => {
    const updated = await groupApi.updateGroup(id, name);
    setGroups((prev) =>
      prev.map((g) => (g._id === id ? updated : g))
    );
  };

  const handleDeleteGroup = async (id: string) => {
    await groupApi.deleteGroup(id);
    setGroups((prev) => prev.filter((g) => g._id !== id));
    const updatedTodos = await todoApi.fetchTodos();
    setTodos(updatedTodos);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50/30 to-violet-50/40">
      <div className="mx-auto flex min-h-screen max-w-5xl gap-6 px-4 py-8">
        <GroupSidebar
          groups={groups}
          selectedGroupId={selectedGroupId}
          onSelectGroup={setSelectedGroupId}
          onCreateGroup={handleCreateGroup}
          onUpdateGroup={handleUpdateGroup}
          onDeleteGroup={handleDeleteGroup}
        />

        <main className="flex min-w-0 flex-1 flex-col items-center gap-6">
          <header className="w-full max-w-xl text-center">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {currentGroup ? currentGroup.name : "All tasks"}
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              {currentGroup
                ? "Tasks in this group"
                : "MERN Stack — MongoDB, Express, React, Node"}
            </p>
          </header>

          <AddTodo onAdd={handleAdd} />

          {error && (
            <div
              className="w-full max-w-xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700 shadow-sm"
              role="alert"
            >
              {error}
              <button
                type="button"
                onClick={() => setError("")}
                className="ml-2 underline focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
                aria-label="Dismiss error"
              >
                Dismiss
              </button>
            </div>
          )}

          {loading ? (
            <p className="text-slate-500">Loading…</p>
          ) : (
            <div className="flex w-full max-w-xl flex-col gap-8">
              <TodoList
                todos={activeTodos}
                emptyMessage="No tasks here. Add one above or switch to another group."
                groups={groups}
                onToggle={handleToggle}
                onUpdateTitle={handleUpdateTitle}
                onUpdatePriority={handleUpdatePriority}
                onUpdateTodoGroup={handleUpdateTodoGroup}
                onDelete={handleDelete}
              />
              {completedTodos.length > 0 && (
                <section aria-label="Completed tasks">
                  <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
                    Completed ({completedTodos.length})
                  </h2>
                  <TodoList
                    todos={completedTodos}
                    emptyMessage=""
                    groups={groups}
                    onToggle={handleToggle}
                    onUpdateTitle={handleUpdateTitle}
                    onUpdatePriority={handleUpdatePriority}
                    onUpdateTodoGroup={handleUpdateTodoGroup}
                    onDelete={handleDelete}
                  />
                </section>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
