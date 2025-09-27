const STORAGE_KEY = "tm_tasks_v1";

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function uid(prefix = "t_") {
  return prefix + Math.random().toString(36).slice(2, 9);
}
