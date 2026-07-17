import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function AddTask() {
  const [task, setTask] = useState({
    title: "",
    description: "",
    category: "Work",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });
const navigate = useNavigate();
  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:5000/api/tasks/create",
      task,
      {
        withCredentials: true,
      }
    );

    console.log(res.data);

    alert("Task Added Successfully!");

    setTask({
      title: "",
      description: "",
      category: "Work",
      priority: "Medium",
      status: "Pending",
      dueDate: "",
    });

    navigate("/tasks");
  } catch (error) {
    console.log(error.response?.data || error);
    alert("Task Add Failed");
  }
};

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
          <h1 className="text-4xl font-bold">Create New Task</h1>
          <p className="mt-2 text-blue-100">
            Organize your work and boost productivity.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-8 space-y-6"
        >
          {/* Title */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Task Title
            </label>

            <input
              type="text"
              name="title"
              value={task.title}
              onChange={handleChange}
              placeholder="Enter task title"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Description
            </label>

            <textarea
              name="description"
              rows="5"
              value={task.description}
              onChange={handleChange}
              placeholder="Write task details..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Grid Fields */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* Category */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Category
              </label>

              <select
                name="category"
                value={task.category}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              >
                <option>Work</option>
                <option>Personal</option>
                <option>Study</option>
                <option>Health</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Priority
              </label>

              <select
                name="priority"
                value={task.priority}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Status
              </label>

              <select
                name="status"
                value={task.status}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Due Date
              </label>

              <input
                type="date"
                name="dueDate"
                value={task.dueDate}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />
            </div>
          </div>

          {/* Quick Info Cards */}
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <div className="bg-blue-50 p-4 rounded-xl">
              <h3 className="font-semibold text-blue-700">
                Work Tasks
              </h3>
              <p className="text-sm text-gray-600">
                Manage office & project work.
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-xl">
              <h3 className="font-semibold text-green-700">
                Personal Tasks
              </h3>
              <p className="text-sm text-gray-600">
                Track your daily goals.
              </p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-xl">
              <h3 className="font-semibold text-yellow-700">
                High Priority
              </h3>
              <p className="text-sm text-gray-600">
                Finish important tasks first.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Create Task
            </button>

            <button
              type="reset"
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTask;