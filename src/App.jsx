import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import EditPage from "./pages/EditPage";
import { loadTasks, saveTasks } from "./utils/storage";

import Counter from "./components/trained";


export default function App() {
  const [tasks, setTasks] = useState(() => loadTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function addTask(task) {
    setTasks((prev) => [task, ...prev]);
  }

  function updateTask(task) {
    setTasks((prev) => prev.map((t) => (t.id === task.id ? task : t)));
  }

  function deleteTask(id) {
    if (window.confirm("Delete this task?")) {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 text-gray-900">
        <header className="bg-white shadow">
          <div className="container mx-auto p-4 flex items-center justify-between">
            <Link to="/" className="text-lg font-bold">Task Manager</Link>
            <nav className="space-x-2">
              <Link to="/">Home</Link>
              <Link to="/create">Create</Link>
            </nav>
          </div>
        </header>

        <main className="py-6">
          <Routes>
            <Route path="/" element={
              <HomePage tasks={tasks} onDelete={deleteTask} />
            } />
            <Route path="/create" element={<CreatePage addTask={addTask} />} />
            <Route path="/edit/:id" element={<EditPage tasks={tasks} updateTask={updateTask} />} />
            <Route path="*" element={<div className="p-4">Not Found</div>} />
          </Routes>
        </main>
        <div>
          <Counter />
        </div>
      </div>
    </BrowserRouter>
  );
}
