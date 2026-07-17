import React from "react";
import {
  ClipboardList,
  CheckCircle,
  Clock,
  CalendarDays,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Card({totalTasks,completedTasks,pendingTasks,inProgressTasks,}) {
  const navigate = useNavigate();

  
  

  const stats = [
  {
    title: "Total Tasks",
    value: totalTasks,
    icon: <ClipboardList size={32} />,
    color: "from-blue-500 to-blue-700",
    filter: "all",
  },
  {
    title: "Completed",
    value: completedTasks,
    icon: <CheckCircle size={32} />,
    color: "from-green-500 to-green-700",
    filter: "Completed",
  },
  {
    title: "Pending",
    value: pendingTasks,
    icon: <Clock size={32} />,
    color: "from-yellow-500 to-orange-500",
    filter: "Pending",
  },
  {
    title: "In Progress",
    value: inProgressTasks,
    icon: <CalendarDays size={32} />,
    color: "from-purple-500 to-pink-500",
    filter: "In Progress",
  },
];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {stats.map((item, index) => (
    <div
      key={index}
      onClick={() => navigate(`/tasks?status=${item.filter}`)}
      className={`relative bg-gradient-to-r ${item.color}
      text-white p-6 rounded-2xl shadow-lg
      hover:scale-105 hover:shadow-2xl
      cursor-pointer transition-all duration-300
      border border-white/20 overflow-hidden`}
    >
      {/* Background Glow */}
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full"></div>

      {/* Pending Badge */}
      {item.filter === "Pending" && item.value > 0 && (
        <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          {item.value}
        </span>
      )}

      <div className="flex justify-between items-center relative z-10">
        <div>
          <h3 className="text-sm font-medium opacity-90 tracking-wide">
            {item.title}
          </h3>

          <p className="text-4xl font-bold mt-2">
            {item.value}
          </p>

          <p className="text-xs opacity-80 mt-2">
            Click to view tasks →
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
          {item.icon}
        </div>
      </div>

      {/* Bottom Progress Line */}
      <div className="w-full h-1 bg-white/20 rounded-full mt-5 overflow-hidden">
        <div
          className="h-full bg-white rounded-full"
          style={{
            width:
              item.filter === "all"
                ? "100%"
                : item.filter === "Completed"
                ? "90%"
                : item.filter === "Pending"
                ? "60%"
                : "75%",
          }}
        ></div>
      </div>
    </div>
  ))}
</div>
  );
}

export default Card;