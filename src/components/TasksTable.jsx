import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function TasksTable({ tasks, onDelete }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const perPage = 5;

  useEffect(() => setPage(1), [search, filter]);

  const filtered = tasks.filter((t) =>
    filter === "all" ? true : t.status === filter
  ).filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const total = filtered.length;
  const pages = Math.ceil(total / perPage);
  const data = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-2 py-1"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-2 py-1"
        >
          <option value="all">All</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((t) => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>{t.status}</td>
              <td>{t.priority}</td>
              <td>
                <button
                  onClick={() => navigate(`/edit/${t.id}`)}
                  className="px-2 border"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(t.id)}
                  className="px-2 border ml-2 bg-red-200"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {data.length === 0 && <tr><td colSpan="4">No tasks</td></tr>}
        </tbody>
      </table>

      <div className="flex justify-between mt-2">
        <span>Page {page} of {pages || 1}</span>
        <div className="flex gap-4">
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
            Prev
          </button>
          <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
