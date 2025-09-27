import React, { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useForm } from "../components/useForm";

export default function EditPage({ tasks, updateTask }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const task = tasks.find((t) => t.id === id);

  const { values, errors, handleChange, handleSubmit, setValues } = useForm(
    { title: "", description: "", priority: "Medium", status: "todo" },
    (v) => { const e = {}; if (!v.title.trim()) e.title = "Title required"; return e; }
  );

  useEffect(() => {
    if (task) setValues(task);
  }, [task, setValues]);

  if (!task) return <div className="p-4">Task not found. <Link to="/">Back</Link></div>;

  function onValid(data) {
    updateTask({ ...task, ...data });
    navigate("/");
  }

  return (
    <div className="p-4 max-w-md">
      <h2 className="text-lg mb-2">Edit Task</h2>
      <form onSubmit={handleSubmit(onValid)} className="space-y-2">
        <input name="title" value={values.title} onChange={handleChange} className="border w-full px-2 py-1"/>
        {errors.title && <p className="text-red-600">{errors.title}</p>}
        <textarea name="description" value={values.description} onChange={handleChange} className="border w-full px-2 py-1"/>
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
        <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded">Save</button>
        <Link to="/" className="ml-2 px-3 py-1 border">Cancel</Link>
      </form>
    </div>
  );
}
