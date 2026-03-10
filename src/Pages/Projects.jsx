import React from "react";
import { Link } from "react-router-dom";
import project2 from "../assets/project2.png";


const Projects = () => {
  return (
    <section className="px-6 md:px-16 lg:px-24 py-16">
      {/* Section Heading */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Projects</h1>
        <p className="text-gray-600 text-base">
          Explore my latest design and development work in detail.
        </p>
      </div>

      {/* Featured Project Card */}
      <div className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden max-w-5xl mx-auto mb-12">
        <div className="bg-gray-50 relative p-12">
          <Link to="/project-details">
            <img
              src={project2}
              alt="Star Medical Project"
              className="rounded-lg shadow-md mx-auto cursor-pointer transform transition-transform duration-300 hover:scale-105"
            />
          </Link>
        </div>

        {/* Bottom Info */}
        <div className="flex items-center justify-between px-8 py-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Star Medical - Healthcare Website
            </h3>
            <div className="flex gap-3">
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#F5F3FF] text-[#A855F7]">
                Web Design
              </span>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#F5F3FF] text-[#A855F7]">
                Branding
              </span>
            </div>
          </div>
          <span className="text-gray-500 text-sm">2025</span>
        </div>
      </div>

      {/* Grid of Additional Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Project 2 */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-gray-50 p-8 flex justify-center">
            <Link to="/projects/wrangle">
              <img
                src={project2}
                alt="Wrangle Project"
                className="rounded-lg shadow-md hover:scale-105 transition cursor-pointer"
              />
            </Link>
          </div>
          <div className="flex items-center justify-between px-6 py-4">
            <h3 className="text-xl font-bold text-gray-900">Wrangle – Slack Tool</h3>
            <span className="text-sm text-gray-500">2024</span>
          </div>
          <div className="flex gap-3 px-6 pb-6">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#F3E8FF] text-[#7C3AED]">
              Web Application
            </span>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#F3E8FF] text-[#7C3AED]">
              Branding
            </span>
          </div>
        </div>

        {/* Project 3 */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-gray-50 p-8 flex justify-center">
            <Link to="/projects/eduflow">
              <img
                src={project2}
                alt="EduFlow Project"
                className="rounded-lg shadow-md hover:scale-105 transition cursor-pointer"
              />
            </Link>
          </div>
          <div className="flex items-center justify-between px-6 py-4">
            <h3 className="text-xl font-bold text-gray-900">EduFlow – Learning Platform</h3>
            <span className="text-sm text-gray-500">2026</span>
          </div>
          <div className="flex gap-3 px-6 pb-6">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#F3E8FF] text-[#7C3AED]">
              Product Design
            </span>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#F3E8FF] text-[#7C3AED]">
              EdTech
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
