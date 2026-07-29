import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const LoginForm = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const handleLogin = (e) => {
    e.preventDefault();

    navigate("/Dashboard");
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-950 bg-opacity-50">
      <form
        onSubmit={handleLogin}
        className="p-8 bg-white rounded-lg shadow-lg w-96 space-y-4"
      >
        <p className="text-xl font-bold text-center text-slate-800">
          Enter your login details
        </p>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-700"
          >
            Enter your email address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 mt-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-slate-700"
          >
            Enter your password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 mt-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
        >
          Finish and Login
        </button>
      </form>
    </div>
  );
};
