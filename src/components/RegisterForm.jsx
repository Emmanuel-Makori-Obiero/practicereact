import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const RegisterForm = () => {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [UserName, setUserName] = useState("");
  const [Email, setEmail] = useState("");
  const [Phone, setPhone] = useState("");
  const [DateOfBirth, setDateOfBirth] = useState("");
  const [Gender, setGender] = useState("");
  const [Password, setPassword] = useState("");
  const [ConfirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    const newUser = {
      id: Date.now(),
      FirstName: firstName,
      LastName: LastName,
      UserName: UserName,
      Email: Email,
      Phone: Phone,
      DateOfBirth: DateOfBirth,
      Gender: Gender,
    };

    if (Password !== ConfirmPassword) {
      alert("passwords do not match");
      return;
    }

    const existingUsers =
      JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const updatedUsers = [...existingUsers, newUser];

    localStorage.setItem("registeredUsers", JSON.stringify(updatedUsers));

    navigate("/Dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 py-12 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-md border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">
          Create an Account
        </h2>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="FirstName"
              className="text-sm font-medium text-slate-700"
            >
              Enter your first name
            </label>
            <input
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              id="FirstName"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="LastName"
              className="text-sm font-medium text-slate-700"
            >
              Enter your Last name
            </label>
            <input
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={LastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              id="LastName"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="UserName"
              className="text-sm font-medium text-slate-700"
            >
              Enter your Username
            </label>
            <input
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={UserName}
              onChange={(e) => setUserName(e.target.value)}
              required
              id="UserName"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="Email"
              className="text-sm font-medium text-slate-700"
            >
              Enter your Email Address
            </label>
            <input
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="Email"
              type="email"
              value={Email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="Phone"
              className="text-sm font-medium text-slate-700"
            >
              Enter Phone Number
            </label>
            <input
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="Phone"
              type="tel"
              value={Phone}
              required
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="DateofBirth"
              className="text-sm font-medium text-slate-700"
            >
              Enter your Date of Birth
            </label>
            <input
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="DateofBirth"
              type="date"
              value={DateOfBirth}
              required
              onChange={(e) => setDateOfBirth(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="Gender"
              className="text-sm font-medium text-slate-700"
            >
              Choose your Gender
            </label>
            <select
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              id="Gender"
              value={Gender}
              onChange={(e) => setGender(e.target.value)}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="Password"
              className="text-sm font-medium text-slate-700"
            >
              Enter New Password
            </label>
            <input
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="Password"
              type="password"
              value={Password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="ConfirmPassword"
              className="text-sm font-medium text-slate-700"
            >
              Confirm Password
            </label>
            <input
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="ConfirmPassword"
              type="password"
              value={ConfirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="mt-4 py-2 px-4 bg-slate-900 text-white font-medium rounded-md hover:bg-slate-800 transition duration-200"
          >
            Complete registration
          </button>
          <div className="flex items-center justify-center mt-4 text-sm text-slate-600">
            <p>Already have an account?&nbsp;</p>
            <Link
              to="/Login"
              className="text-blue-600 font-medium hover:underline"
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
