import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddTask() {
  const navigate = useNavigate();

  const [task, setTask] = useState({
    title: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/tasks/create",
        {
          title: task.title,
          description: task.description,
        },
        {
          withCredentials: true,
        }
      );

      console.log(res.data);

      alert("Task Added Successfully ✅");

      setTask({
        title: "",
        description: "",
      });

      navigate("/tasks");
    } catch (error) {
      console.log(error.response?.data);
      alert("Failed to add task ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
          <h1 className="text-4xl font-bold">Create New Task</h1>
          <p className="mt-2 text-blue-100">
            Organize your work and boost productivity.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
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
            <label className="block text-gray-700 font-semibold mb-2">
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

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-xl">
              <h3 className="font-semibold text-blue-700">
                Work Tasks
              </h3>
              <p className="text-sm text-gray-600">
                Manage office and project work.
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-xl">
              <h3 className="font-semibold text-green-700">
                Personal Goals
              </h3>
              <p className="text-sm text-gray-600">
                Track daily achievements.
              </p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-xl">
              <h3 className="font-semibold text-yellow-700">
                Productivity
              </h3>
              <p className="text-sm text-gray-600">
                Stay organized and focused.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              {loading ? "Creating..." : "Create Task"}
            </button>

            <button
              type="reset"
              onClick={() =>
                setTask({
                  title: "",
                  description: "",
                })
              }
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