import { Link } from "react-router-dom";
import { Login } from "./Login";
import { Navbar } from "../components/Navbar";
import { AnalyticsCard } from "../components/Dashboard/Analyticscard";
import { UserTable } from "../components/Dashboard/UserTable";
import { useState } from "react";

export const Dashboard = () => {
  const [users, setUsers] = useState("");

  const handlAddUsers = (newUser) => {
    setUsers([...users, newUser]);
  };
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-6">
        {/* Analytics Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <AnalyticsCard title={"Total Users"} number={"10"} />
          <AnalyticsCard title={"Total filtered users"} number={"30"} />
        </div>

        {/* User Table Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <UserTable />
        </div>

        {/* Logout Action */}
        <div className="flex justify-end pt-4">
          <Link
            to="/Login"
            className="px-4 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition"
          >
            Logout
          </Link>
        </div>
      </main>
    </div>
  );
};
