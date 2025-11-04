const defaultTasks = [
  {
    id: 1,
    title: "Design new landing page",
    priority: "High",
    status: "Pending",
    assignee: "Sarah Chen",
    dueDate: "2025-11-10"
  },
  {
    id: 2,
    title: "Fix authentication bug",
    priority: "High",
    status: "Completed",
    assignee: "Mike Johnson",
    dueDate: "2025-11-03"
  },
  {
    id: 3,
    title: "Write API documentation",
    priority: "Medium",
    status: "Pending",
    assignee: "Emily Davis",
    dueDate: "2025-11-15"
  }
];

const teamMembers = [
  { name: "David Warner", role: "Designer", avatar: "/avatars/david.jpg", tasks: 12 },
  { name: "Virat Kohli", role: "Developer", avatar: "/avatars/kohli.jpg", tasks: 8 },
  { name: "Rohit Sharma", role: "PM", avatar: "/avatars/sharma.jpg", tasks: 15 }
];

export function getTasks() {
  if (typeof window === 'undefined') return defaultTasks;
  const saved = localStorage.getItem('tasks');
  return saved ? JSON.parse(saved) : defaultTasks;
}

export function saveTasks(tasks) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
}

export function getTeam() {
  return teamMembers;
}