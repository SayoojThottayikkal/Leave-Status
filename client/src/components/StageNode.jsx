import React from "react";

export default function StageNode({ role, user, status, labelPosition, name }) {
  const statusClasses = {
    completed: " ring-2 ring-green-400 shadow-md",
    current: "ring-4 ring-blue-500 shadow-xl animate-pulse",
    rejected: "ring-4 ring-red-500 shadow-lg",
    upcoming: "ring-2 ring-gray-300 shadow",
  };
  console.log(name);
  const labelColor =
    status === "completed"
      ? "text-gray-800"
      : status === "current"
      ? "text-blue-700 font-semibold"
      : status === "rejected"
      ? "text-red-600 font-semibold"
      : "text-gray-600";

  return (
    <div className="flex flex-col items-center relative">
      <div
        className={`w-12 h-12 rounded-full overflow-hidden bg-white flex items-center justify-center transition-all duration-300 border-2 ${statusClasses[status]}`}
      >
        {user?.profileImage ? (
          <img
            src={`http://localhost:5001/uploads/${user.profileImage}`}
            alt={user?.name || role}
            className="w-full h-full object-cover rounded-full"
          />
        ) : (
          <span className="text-base font-bold text-gray-700">
            {role[0].toUpperCase()}
          </span>
        )}
      </div>

      {labelPosition === "bottom" && (
        <div
          className={`mt-2 text-xs absolute top-14 w-24 text-center ${labelColor}`}
        >
          {name}
        </div>
      )}

      {labelPosition === "top" && (
        <div
          className={`mb-2 text-xs absolute -top-8 w-24 text-center ${labelColor}`}
        >
          {name}
        </div>
      )}
    </div>
  );
}
