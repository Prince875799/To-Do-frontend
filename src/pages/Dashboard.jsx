import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
const navigate = useNavigate();

return ( <div className="min-h-screen bg-gray-100 p-6"> <div className="max-w-7xl mx-auto">

```
    {/* Welcome Section */}
    <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-3xl p-8 shadow-lg">
      <h1 className="text-4xl font-bold">
        Dashboard 👋
      </h1>

      <p className="mt-2 text-indigo-100">
        Welcome back! Here's an overview of your productivity.
      </p>
    </div>

    {/* Summary Cards */}
    <div className="grid md:grid-cols-4 gap-6 mt-8">

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-gray-500">Total Tasks</h3>
        <p className="text-3xl font-bold text-blue-600 mt-2">
          24
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-gray-500">Completed</h3>
        <p className="text-3xl font-bold text-green-600 mt-2">
          18
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-gray-500">Pending</h3>
        <p className="text-3xl font-bold text-yellow-600 mt-2">
          4
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-gray-500">In Progress</h3>
        <p className="text-3xl font-bold text-purple-600 mt-2">
          2
        </p>
      </div>

    </div>

    {/* Progress Section */}
    <div className="bg-white rounded-2xl shadow-md p-6 mt-8">
      <div className="flex justify-between">
        <h2 className="text-xl font-bold">
          Productivity Progress
        </h2>

        <span className="font-bold text-green-600">
          75%
        </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
        <div
          className="bg-green-500 h-4 rounded-full"
          style={{ width: "75%" }}
        ></div>
      </div>
    </div>

    {/* Quick Actions */}
    <div className="grid md:grid-cols-3 gap-6 mt-8">

      <button
        onClick={() => navigate("/add-task")}
        className="bg-blue-600 text-white p-6 rounded-2xl shadow-md hover:bg-blue-700"
      >
        ➕ Create New Task
      </button>

      <button
        onClick={() => navigate("/tasks")}
        className="bg-green-600 text-white p-6 rounded-2xl shadow-md hover:bg-green-700"
      >
        📋 View My Tasks
      </button>

      <button
        onClick={() => navigate("/search")}
        className="bg-purple-600 text-white p-6 rounded-2xl shadow-md hover:bg-purple-700"
      >
        🔍 Search Tasks
      </button>

    </div>

    {/* Activity Section */}
    <div className="bg-white rounded-2xl shadow-md p-6 mt-8">
      <h2 className="text-xl font-bold mb-4">
        Recent Activity
      </h2>

      <div className="space-y-3">
        <div className="border-l-4 border-green-500 pl-4">
          Task "Build API" marked as Completed
        </div>

        <div className="border-l-4 border-blue-500 pl-4">
          New task "Learn Redux" created
        </div>

        <div className="border-l-4 border-yellow-500 pl-4">
          Task "UI Design" moved to In Progress
        </div>
      </div>
    </div>

  </div>
</div>


);
}

export default Dashboard;
