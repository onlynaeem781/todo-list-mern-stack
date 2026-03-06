const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export const fetchGroups = async () => {
  const res = await fetch(`${API_BASE}/groups`);
  if (!res.ok) throw new Error("Failed to fetch groups");
  return res.json();
};

export const createGroup = async (name: string) => {
  const res = await fetch(`${API_BASE}/groups`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name.trim() }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error ?? "Failed to create group");
  }
  return res.json();
};

export const updateGroup = async (id: string, name: string) => {
  const res = await fetch(`${API_BASE}/groups/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name.trim() }),
  });
  if (!res.ok) throw new Error("Failed to update group");
  return res.json();
};

export const deleteGroup = async (id: string) => {
  const res = await fetch(`${API_BASE}/groups/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete group");
  return res.json();
};
