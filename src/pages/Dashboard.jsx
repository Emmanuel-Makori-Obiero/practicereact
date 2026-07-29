import { Link } from "react-router-dom";
import { Login } from "./Login";
import { Navbar } from "../components/Navbar";

export const Dashboard = () => {
  return (
    <>
      <Navbar />
      <Link to="/Login" className="bg-black text-amber-50">
        Logout
      </Link>
    </>
  );
};
