import type { Todo, TodoPriority, Group } from "../types/todo";
import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  emptyMessage?: string;
  sectionTitle?: string;
  groups: Group[];
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onUpdateTitle: (id: string, title: string) => Promise<void>;
  onUpdatePriority: (id: string, priority: TodoPriority) => Promise<void>;
  onUpdateTodoGroup: (id: string, groupId: string | null) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
};

const TodoList = ({
  todos,
  emptyMessage = "No tasks here. Add one above or switch to another group.",
  sectionTitle,
  groups,
  onToggle,
  onUpdateTitle,
  onUpdatePriority,
  onUpdateTodoGroup,
  onDelete,
}: TodoListProps) => {
  if (todos.length === 0) {
    if (!emptyMessage) return null;
    return (
      <p className="w-full max-w-xl rounded-xl border border-dashed border-slate-300 bg-white/60 px-6 py-10 text-center text-slate-500 shadow-sm">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="w-full max-w-xl">
      {sectionTitle ? (
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
          {sectionTitle}
        </h2>
      ) : null}
      <ul className="flex flex-col gap-2" aria-label="Todo list">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          groups={groups}
          onToggle={onToggle}
          onUpdateTitle={onUpdateTitle}
          onUpdatePriority={onUpdatePriority}
          onUpdateTodoGroup={onUpdateTodoGroup}
          onDelete={onDelete}
        />
      ))}
      </ul>
    </div>
  );
};

export default TodoList;
