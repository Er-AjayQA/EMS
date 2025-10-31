import "./App.css";
import { Login } from "./components/Auth/Login";
import { AdminDashboard } from "./components/Dashboard/AdminDashboard";
import { EmployeeDashboard } from "./components/Dashboard/EmployeeDashboard";

export const App = () => {
  return (
    <>
      {
        /* <Login /> */
        // <EmployeeDashboard />
        <AdminDashboard />
      }
    </>
  );
};
