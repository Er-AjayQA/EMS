import { AllTasks } from "../Other/AllTasks";
import { CreateTask } from "../Other/CreateTask";
import { Header } from "../Other/Header";

export const AdminDashboard = () => {
  return (
    <div className="h-screen w-full p-7">
      <Header />
      <CreateTask />
      <AllTasks />
    </div>
  );
};
