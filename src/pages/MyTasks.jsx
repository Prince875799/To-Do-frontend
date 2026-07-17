import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

function MyTasks() {

  const location = useLocation();

     const queryParams = new URLSearchParams(location.search);
    const statusFilter = queryParams.get("status");
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const [editTask, setEditTask] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editStatus, setEditStatus] = useState("");
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks/all",
        {
          withCredentials: true,
        }
      );

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/tasks/${id}`,
        {
          withCredentials: true,
        }
      );

      setTasks(tasks.filter((task) => task._id !== id));

      alert("Task Deleted Successfully");
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/tasks/${editTask._id}`,
        {
          title: editTitle,
          description: editDescription,
          status: editStatus,
        },
        {
          withCredentials: true,
        }
      );

      setTasks(
        tasks.map((task) =>
          task._id === editTask._id ? res.data : task
        )
      );

      setEditTask(null);

      alert("Task Updated Successfully");
    } catch (error) {
      console.log(error);
    }
  };

  const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesStatus =
    !statusFilter ||
    statusFilter === "all" ||
    task.status === statusFilter;

  return matchesSearch && matchesStatus;
});

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            My Tasks
          </h1>

          <p className="text-gray-500 mt-2">
            Total Tasks: {tasks.length}
          </p>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-2xl shadow-md mb-6">
          <input
            type="text"
            placeholder="Search task..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Tasks */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <div
              key={task._id}
              className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">
                  {task.title}
                </h2>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    task.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {task.status}
                </span>
              </div>

              <p className="text-gray-600 mt-3">
                {task.description}
              </p>

              <p className="text-sm text-gray-400 mt-4">
                Created:{" "}
                {new Date(task.createdAt).toLocaleDateString()}
              </p>

              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => {
                    setEditTask(task);
                    setEditTitle(task.title);
                    setEditDescription(task.description);
                    setEditStatus(task.status);
                  }}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(task._id)}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Tasks */}
        {filteredTasks.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-10 text-center mt-6">
            <h2 className="text-xl font-semibold text-gray-600">
              No Tasks Found
            </h2>
          </div>
        )}

        {/* Edit Modal */}
        {editTask && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">
              <h2 className="text-2xl font-bold mb-4">
                Update Task
              </h2>

              <input
                type="text"
                value={editTitle}
                onChange={(e) =>
                  setEditTitle(e.target.value)
                }
                className="w-full border p-3 rounded-lg mb-4"
                placeholder="Task Title"
              />

              <textarea
                rows="4"
                value={editDescription}
                onChange={(e) =>
                  setEditDescription(e.target.value)
                }
                className="w-full border p-3 rounded-lg mb-4"
                placeholder="Task Description"
              />
             <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">
                  Status
                </label>

               <select
                 value={editStatus}
               onChange={(e) => setEditStatus(e.target.value)}
               className="w-full border p-3 rounded-lg"
             >
               <option value="Pending">Pending</option>
               <option value="Completed">Completed</option>
             </select>
           </div>
              <div className="flex gap-3">
                <button
                  onClick={handleUpdate}
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
                >
                  Save Changes
                </button>

                <button
                  onClick={() => setEditTask(null)}
                  className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default MyTasks;