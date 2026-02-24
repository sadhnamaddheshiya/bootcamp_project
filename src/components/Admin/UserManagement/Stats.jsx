// UserManagement.jsx
import React, { useState } from "react";
import Stats from "./Stats";

function UserManagement() {
  // Initial dummy users
  const [users, setUsers] = useState([
    { id: 1, name: "Rahul", type: "Student", status: "Active" },
    { id: 2, name: "Amit", type: "Staff", status: "Active" },
    { id: 3, name: "Priya", type: "Student", status: "Delete" },
    { id: 4, name: "Suman", type: "Staff", status: "Active" },
  ]);

  return (
    <div className="p-6 space-y-6">
      {/* Stats Section */}
      <Stats users={users} />

      {/* Users List Section (optional UI) */}
      <div className="bg-white shadow rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-4">Users List</h2>
        <ul className="space-y-2">
          {users.map((user) => (
            <li
              key={user.id}
              className="flex justify-between items-center border-b pb-2"
            >
              <span>
                {user.name} – {user.type}
              </span>
              <span
                className={`text-sm font-medium ${
                  user.status === "Active"
                    ? "text-green-600"
                    : user.status === "Delete"
                    ? "text-red-600"
                    : "text-gray-600"
                }`}
              >
                {user.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default UserManagement;
