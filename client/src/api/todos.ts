const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export const fetchTodos = async () => {
  const res = await fetch(`${API_BASE}/todos`);
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
};

export const createTodo = async (
  title: string,
  priority: "low" | "medium" | "high" = "medium",
  groupId?: string | null
) => {
  const res = await fetch(`${API_BASE}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, priority, groupId: groupId ?? undefined }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error ?? "Failed to create todo");
  }
  return res.json();
};

export const updateTodo = async (
  id: string,
  updates: {
    title?: string;
    completed?: boolean;
    priority?: "low" | "medium" | "high";
    groupId?: string | null;
  }
) => {
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error("Failed to update todo");
  return res.json();
};

export const deleteTodo = async (id: string) => {
  const res = await fetch(`${API_BASE}/todos/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete todo");
  return res.json();
};
