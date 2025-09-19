export type ID = string;

export type User = { id: ID; name: string; avatarUrl?: string };

export type Task = {
  id: ID;
  projectId: ID;
  columnId: ID;
  title: string;
  description?: string;
  assignees: ID[];
  order: number;
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
};

export type Column = {
  id: ID;
  projectId: ID;
  name: string;
  order: number;
};

export type Project = {
  id: ID;
  name: string;
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
};

export type KanbanState = {
  users: User[];
  projects: Project[];
  columns: Column[];
  tasks: Task[];
};
