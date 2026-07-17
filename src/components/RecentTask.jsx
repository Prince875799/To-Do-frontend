import React, { useEffect, useState } from "react";
import axios from "axios";

function RecentTask() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchRecentTasks();
  }, []);

  const fetchRecentTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks/all",
        {
          withCredentials: true,
        }
      );

      // Latest 5 tasks show karo
      setTasks(res.data.slice(0, 5));
    } catch (error) {
      console.log(error);
    }
  };

  const overallProgress =
    tasks.length > 0
      ? Math.round(
          tasks.reduce(
            (acc, task) =>
              acc + (task.status === "Completed" ? 100 : 50),
            0
          ) / tasks.length
        )
      : 0;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-6 w-full max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Recent Tasks
          </h2>

          <p className="text-gray-500 text-sm">
            Latest tasks from your account
          </p>
        </div>

        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
          {tasks.length} Tasks
        </span>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {tasks.map((task) => {
          const progress =
            task.status === "Completed" ? 100 : 50;

          return (
            <div
              key={task._id}
              className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="font-semibold text-gray-800 text-lg">
                    {task.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {new Date(
                      task.createdAt
                    ).toLocaleDateString()}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    task.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {task.status}
                </span>
              </div>

              <p className="text-gray-600 mb-3">
                {task.description}
              </p>

              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${
                    progress === 100
                      ? "bg-green-500"
                      : "bg-yellow-500"
                  }`}
                  style={{
                    width: `${progress}%`,
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Overall Progress */}
      <div className="mt-6 bg-gray-50 p-4 rounded-xl">
        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">
            Overall Completion
          </span>

          <span className="font-bold text-green-600">
            {overallProgress}%
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
          <div
            className="bg-green-500 h-3 rounded-full"
            style={{
              width: `${overallProgress}%`,
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default RecentTask;