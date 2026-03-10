import React, { useState } from "react";
import { sidebarLinks } from "./SidebarData";
import { useLocation, Link } from "react-router-dom";
import { HiArrowRight, HiMenu } from "react-icons/hi";
import zips from "../../assets/zips.jpg";

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed top-4 left-4 z-[999] bg-white p-2 rounded-lg shadow-md hover:scale-105 transition"
      >
        <HiMenu size={24} />
      </button>

      {/* Sidebar */}
      <aside
        className={`
        fixed top-0 left-0 z-40
        w-[280px] h-screen
        bg-[#F6F3FF]
        flex flex-col justify-between
        px-6 py-7
        shadow-xl
        overflow-y-auto
        transform transition-all duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}
      >
        {/* Profile */}
        <div className="flex flex-col items-center mt-2">
          <img
            src={zips}
            alt="Hamza Saadat"
            className="w-[80px] h-[80px] rounded-full object-cover border-2 border-purple-400 shadow-md transition hover:scale-105"
          />

          <h2 className="mt-3 text-[19px] font-bold text-gray-900">
            Hamza Saadat
          </h2>

          <p className="text-[14px] text-gray-500">
            Frontend Developer
          </p>
        </div>

        {/* Navigation */}
        <nav className="mt-10 flex flex-col gap-3">
          {sidebarLinks.map(({ id, label, icon: Icon, path }) => {
            const isActive = location.pathname === path;

            return (
              <Link
                key={id || label}
                to={path}
                className={`
                relative group flex items-center gap-3
                px-4 py-3
                rounded-xl
                text-[15px] font-medium
                transition-all duration-300
                ${
                  isActive
                    ? "bg-[#E9DCFF] text-[#7C3AED]"
                    : "text-gray-600 border border-[#EEEEEE]"
                }
                hover:bg-[#EFE7FF] hover:text-[#7C3AED] hover:shadow-sm
              `}
              >
                {/* Active indicator */}
                {isActive && (
                  <span className="absolute left-0 top-0 h-full w-[4px] bg-purple-500 rounded-r"></span>
                )}

                <Icon className="w-5 h-5 transition group-hover:scale-110" />

                {label}
              </Link>
            );
          })}
        </nav>

        {/* Hire Me */}
        <div className="mb-2">
          <p className="text-[13px] font-semibold text-gray-800 mb-3">
            Available Now
          </p>

          <button className="w-full flex items-center justify-center gap-2 bg-[#8B5CF6] text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:bg-[#7C3AED] hover:shadow-lg hover:scale-[1.02]">
            Hire Me
            <HiArrowRight className="w-4 h-4 transition group-hover:translate-x-1" />
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;