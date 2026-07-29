import React from "react";
import Padlock from "../assets/Padlock.svg";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <>
      <div className="flex bg-blue-950 bg-opacity-50 justify-between items-center px-6 py-2">
        <img src={Padlock} alt="Padlock Icon" className="h-10 w-10" />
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
