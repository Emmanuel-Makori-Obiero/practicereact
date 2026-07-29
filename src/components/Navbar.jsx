import React from "react";
import Padlock from "../assets/padlock.svg";
import { Link } from "react-router-dom";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";

export const Navbar = () => {
  return (
    <>
      <div className="flex bg-blue-950 bg-opacity-50 justify-between">
        <img src="Padlock" className="p-4 h-10 w-10" />
        <div className="flex gap-4">
          <Link to="/Login">
            <b className="text-white hover:text-black">Login</b>
          </Link>
          <Link to="/Register">
            <b className="text-white hover:text-black">Register</b>
          </Link>
        </div>
      </div>
    </>
  );
};
