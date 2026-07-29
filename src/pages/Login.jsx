import { Link } from "react-router-dom";
import { Dashboard } from "./Dashboard";
import { Navbar } from "../components/Navbar";
import { LoginForm } from "../components/LoginForm";

export const Login = () => {
  return (
    <>
      <Navbar />
      <LoginForm />
      <p>Hi</p>
      <Link to="/Dashboard" className="bg-black text-white">
        Got to dashboard
      </Link>
    </>
  );
};
