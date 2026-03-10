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
      {/* Mobile Toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed top-4 left-4 z-[999] bg-white p-3 rounded-xl shadow-md transition hover:scale-105"
      >
        <HiMenu size={26} />
      </button>

      {/* Sidebar */}
      <aside
        className={`
        fixed top-0 left-0 z-40
        w-[260px] h-screen
        bg-[#F6F3FF]
        flex flex-col justify-between
        px-6 py-10
        shadow-2xl
        overflow-y-auto
        transform transition-all duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}
      >
        {/* Profile */}
        <div className="flex flex-col items-center">
          <img
            src={zips}
            alt="Hamza Saadat"
            className="w-[95px] h-[95px] rounded-full object-cover border-2 border-purple-400 shadow-md transition hover:scale-110"
          />

          <h2 className="mt-4 text-[20px] font-bold text-gray-900">
            Hamza Saadat
          </h2>

          <p className="text-[14px] text-gray-500">
            Frontend Developer
          </p>
        </div>

        {/* Navigation */}
        <nav className="mt-12 flex flex-col gap-4">
          {sidebarLinks.map(({ id, label, icon: Icon, path }) => {
            const isActive = location.pathname === path;

            return (
              <Link
                key={id || label}
                to={path}
                className={`
                group relative flex items-center gap-3
                px-5 py-3
                rounded-xl
                text-[15px] font-medium
                transition-all duration-300
                ${
                  isActive
                    ? "bg-[#E9DCFF] text-[#7C3AED]"
                    : "text-gray-700 border border-[#E8E8E8]"
                }
                hover:bg-black hover:text-white hover:shadow-md
              `}
              >
                {/* Active Indicator */}
                {isActive && (
                  <span className="absolute left-0 top-0 h-full w-[4px] bg-purple-500 rounded-r"></span>
                )}

                {/* Icon */}
                <Icon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />

                {label}
              </Link>
            );
          })}
        </nav>

        {/* Hire Button */}
        <div className="mt-10">
          <p className="text-[13px] font-semibold text-gray-800 mb-3">
            Available Now
          </p>

         <Link
  to="/contact"
  className="group w-full flex items-center justify-center gap-2 bg-[#8B5CF6] text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:bg-black hover:shadow-lg"
>
  Hire Me
  <HiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-45" />
</Link>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;