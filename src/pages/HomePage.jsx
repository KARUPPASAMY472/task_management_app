import React from "react";
import { Link } from "react-router-dom";
import TasksTable from "../components/TasksTable";

export default function HomePage({ tasks, onDelete }) {
  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Tasks</h1>
        <Link to="/create" className="bg-blue-600 text-white px-3 py-1 rounded">+ New Task</Link>
      </div>
      <TasksTable tasks={tasks} onDelete={onDelete} />
    </div>
  );
}
