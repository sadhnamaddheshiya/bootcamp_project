import React from "react";

function StatusBadge({ status }) {
  const base = "px-3 py-1 text-xs font-semibold rounded-full capitalize";
  switch ((status || "")) {
    case 1:
      return (
        <span className={`${base} bg-green-100 text-green-700`}>Active</span>
      );
    case 0:
      return (
        <span className={`${base} bg-yellow-100 text-yellow-700`}>
          Inactive
        </span>
      );
    case 2:
      return <span className={`${base} bg-red-100 text-red-700`}>Deleted</span>;
    default:
      return ( 
        <span className={`${base} bg-gray-100 text-gray-700`}>
          {status || "N/A"}
        </span>
      );
  }
}

export default StatusBadge;
