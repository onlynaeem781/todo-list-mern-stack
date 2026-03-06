# To-Do List — MERN Stack

A full-stack task list app with groups, priorities, and completed tasks. Built with MongoDB, Express, React, and Node.

## Features

- **Add tasks** — Create todos with a title and priority (Low, Medium, High)
- **Groups** — Organize tasks into groups; create, rename, and delete groups
- **Priorities** — Set priority per task with color-coded rows
- **Complete tasks** — Mark tasks done; view completed items in a separate list
- **Edit & delete** — Inline edit titles, change priority or group, delete tasks

## Prerequisites

- **Node.js** 18+ and npm
- **MongoDB** running locally or a MongoDB Atlas connection string

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/mern-todo.git
cd mern-todo
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and set:

- `MONGODB_URI` — MongoDB connection string (e.g. `mongodb://localhost:27017/todo-mern`)
- `PORT` — Server port (default: `5000`)

## How to Run

Start the **server** and **client** in separate terminals.

**Terminal 1 — Backend**

```bash
npm run server
```

Server runs at `http://localhost:5000`.

**Terminal 2 — Frontend**

```bash
npm run client
```

Client runs at `http://localhost:5173` (Vite dev server).

Open [http://localhost:5173](http://localhost:5173) in your browser to use the app.

## How to Use

1. **Add a task** — Type in the input, choose a priority, and click **Add**.
2. **Groups** — Use the sidebar to create groups, click a group to filter tasks, or select **All tasks** to see everything.
3. **Set group** — New tasks go to the currently selected group (or ungrouped if **All tasks** is selected).
4. **Change priority** — Use the priority dropdown on each task (Low / Medium / High).
5. **Move task to group** — Use the group dropdown on each task row.
6. **Edit title** — Click the task text to edit inline; press Enter to save, Escape to cancel.
7. **Complete** — Check the checkbox to mark a task complete; completed tasks appear at the bottom.
8. **Delete** — Click the × button on a task to remove it.
9. **Manage groups** — Hover a group in the sidebar to reveal edit (pencil) and delete (trash) buttons.

## Tech Stack

| Layer      | Tech                    |
|-----------|--------------------------|
| Backend   | Node.js, Express, Mongoose |
| Frontend  | React, TypeScript, Vite  |
| Styling   | TailwindCSS              |
| Database  | MongoDB                  |

## Project Structure

```
mern-todo/
├── client/          # React frontend (Vite)
│   ├── src/
│   │   ├── api/     # API client (todos, groups)
│   │   ├── components/
│   │   └── types/
│   └── package.json
├── server/          # Express backend
│   ├── models/      # Mongoose models (Todo, Group)
│   ├── routes/      # API routes
│   └── package.json
├── .env.example
├── package.json     # Root scripts
└── README.md
```

## API Endpoints

| Method | Endpoint        | Description          |
|--------|-----------------|----------------------|
| GET    | `/api/todos`    | List all todos       |
| POST   | `/api/todos`    | Create a todo        |
| PUT    | `/api/todos/:id`| Update a todo        |
| DELETE | `/api/todos/:id`| Delete a todo        |
| GET    | `/api/groups`   | List all groups      |
| POST   | `/api/groups`   | Create a group       |
| PUT    | `/api/groups/:id`| Update a group      |
| DELETE | `/api/groups/:id`| Delete a group      |

## License

MIT
