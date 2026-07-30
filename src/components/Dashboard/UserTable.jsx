import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export const UserTable = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Fetch stored users from localStorage when the table loads
    const storedUsers =
      JSON.parse(localStorage.getItem("registeredUsers")) || [];
    setUsers(storedUsers);
  }, []);

  return (
    <div className="overflow-x-auto p-4">
      <table className="min-w-full bg-white border border-slate-200 rounded-lg shadow-md">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-200 text-left">
            <th className="py-3 px-4 font-semibold text-slate-700">
              First Name
            </th>
            <th className="py-3 px-4 font-semibold text-slate-700">
              Last Name
            </th>
            <th className="py-3 px-4 font-semibold text-slate-700">Username</th>
            <th className="py-3 px-4 font-semibold text-slate-700">Email</th>
            <th className="py-3 px-4 font-semibold text-slate-700">Phone</th>
            <th className="py-3 px-4 font-semibold text-slate-700">Gender</th>
            <th className="py-3 px-4 font-semibold text-slate-700">
              Date of Birth
            </th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center py-4 text-slate-500">
                No registered users found.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-slate-100 hover:bg-slate-50"
              >
                <td className="py-3 px-4 text-slate-600">{user.firstName}</td>
                <td className="py-3 px-4 text-slate-600">{user.lastName}</td>
                <td className="py-3 px-4 text-slate-600">{user.username}</td>
                <td className="py-3 px-4 text-slate-600">{user.email}</td>
                <td className="py-3 px-4 text-slate-600">{user.phone}</td>
                <td className="py-3 px-4 text-slate-600">{user.gender}</td>
                <td className="py-3 px-4 text-slate-600">{user.dateOfBirth}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
