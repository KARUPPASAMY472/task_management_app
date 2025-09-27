import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "../components/useForm";
import { uid } from "../utils/storage";

export default function CreatePage({ addTask }) {
  const navigate = useNavigate();
  const { values, errors, handleChange, handleSubmit } = useForm(
    { title: "", description: "", priority: "Medium", status: "todo" },
    (v) => {
      const e = {};
      if (!v.title.trim()) e.title = "Title required";
      return e;
    }
  );

  function onValid(data) {
    addTask({ ...data, id: uid(), createdAt: new Date().toISOString() });
    navigate("/");
  }

  return (
    <div className="p-4 max-w-md">
      <h2 className="text-lg mb-2">Create Task</h2>
      <form onSubmit={handleSubmit(onValid)} className="space-y-2">
        <input name="title" value={values.title} onChange={handleChange} placeholder="Title" className="border w-full px-2 py-1"/>
        {errors.title && <p className="text-red-600">{errors.title}</p>}
        <textarea name="description" value={values.description} onChange={handleChange} placeholder="Description" className="border w-full px-2 py-1"/>
        <select name="priority" value={values.priority} onChange={handleChange} className="border w-full px-2 py-1">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <select name="status" value={values.status} onChange={handleChange} className="border w-full px-2 py-1">
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button type="submit" className="bg-green-600 text-white px-3 py-1 rounded">Create</button>
        <Link to="/" className="ml-2 px-3 py-1 border">Cancel</Link>
      </form>
    </div>
  );
}
