import React, { useState } from "react";
import Sidebar from "./Components/Layout/Sidebar";
import AppRoutes from "./Routes/AppRoutes";
import { HiMenu } from "react-icons/hi";
import TestingNotice from "./Components/TestingNotice";

const App = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex">

      {/* Mobile Hamburger */}
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed top-4 left-4 z-[999] bg-white p-2 rounded-lg shadow-md"
      >
        <HiMenu size={24} />
      </button>

      {/* Sidebar */}
      <Sidebar open={open} />

      {/* Main Content */}
      <main className="flex-1 lg:ml-[250px] h-screen overflow-y-auto p-6">
        <TestingNotice />
        <AppRoutes />
      </main>
    </div>
  );
};

export default App;