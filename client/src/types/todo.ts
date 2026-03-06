export type TodoPriority = "low" | "medium" | "high";

export interface Group {
  _id: string;
  name: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
  priority?: TodoPriority;
  group?: string | null;
  createdAt: string;
  updatedAt: string;
}
