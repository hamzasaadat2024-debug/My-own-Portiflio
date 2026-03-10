import { useState } from "react";
import Sidebar from "../Components/Sidebar/Sidebar";
import { HiMenu } from "react-icons/hi";

const Layout = ({ children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex">

      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-lg shadow-md"
      >
        <HiMenu size={24} />
      </button>

      {/* Sidebar */}
      <Sidebar open={open} />

      {/* Page Content */}
      <main className="flex-1 lg:ml-[250px] h-screen overflow-y-auto p-6 bg-gray-50">
        {children}
      </main>

    </div>
  );
};

export default Layout;