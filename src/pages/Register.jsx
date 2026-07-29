import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { RegisterForm } from "../components/RegisterForm";

export const Register = () => {
  return (
    <>
      <Navbar />
      <RegisterForm />
    </>
  );
};
