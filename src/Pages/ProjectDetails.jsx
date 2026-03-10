import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import project2 from "../assets/project2.png";


const ProjectDetails = () => {
  const navigate = useNavigate();

  return (
    <div className="px-6 md:px-16 lg:px-24 py-16 bg-white text-gray-700">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-10 flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition"
      >
        <FiArrowLeft /> Back
      </button>

      {/* Project Title */}
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Star Medical – Healthcare Website
      </h1>
      <p className="text-base text-gray-600 mb-12">
        A case study of designing a modern healthcare platform with improved
        usability, accessibility, and trust.
      </p>

      {/* Project Overview */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Overview</h2>
        <p className="text-base leading-relaxed text-gray-600">
          Star Medical is a healthcare website designed to streamline patient
          communication, provide clear service information, and improve trust
          through a modern interface. The goal was to create a user‑friendly
          platform that balances professionalism with warmth.
        </p>
      </section>

      {/* Project Goals */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Goals</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li><span className="font-semibold">Streamline Access:</span> Make healthcare services easy to find and navigate.</li>
          <li><span className="font-semibold">Improve Trust:</span> Use clear design language to reassure patients.</li>
          <li><span className="font-semibold">Enhance Usability:</span> Ensure accessibility and responsive layouts across devices.</li>
        </ul>
      </section>

      {/* Challenges */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">The Challenges</h2>
        <p className="text-base leading-relaxed text-gray-600">
          Existing healthcare sites were cluttered, lacked intuitive navigation,
          and often failed accessibility standards. Patients struggled to find
          information quickly and trust the platform.
        </p>
      </section>

      {/* Solutions */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">The Solutions</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li><span className="font-semibold">Redesigned Interface:</span> Clean, modern layout with clear hierarchy.</li>
          <li><span className="font-semibold">Accessible Design:</span> WCAG‑compliant typography and color contrast.</li>
          <li><span className="font-semibold">Responsive Screens:</span> Optimized for mobile, tablet, and desktop.</li>
        </ul>
      </section>

      {/* Showcase Screenshots */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Project Screens</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <img src={project2} alt="Homepage" className="rounded-lg shadow-md hover:scale-105 transition" />
          {/* <img src={project2b} alt="Dashboard" className="rounded-lg shadow-md hover:scale-105 transition" /> */}
        </div>
      </section>

      {/* Outcome */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Outcome & Impact</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li><span className="font-semibold">User Adoption:</span> Increased patient engagement and appointment bookings.</li>
          <li><span className="font-semibold">Efficiency:</span> Reduced support queries by simplifying navigation.</li>
          <li><span className="font-semibold">Trust:</span> Positive feedback on clarity and professionalism.</li>
        </ul>
      </section>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-12">
        <Link
          to="/projects/previous"
          className="flex items-center gap-2 px-6 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition"
        >
          <FiArrowLeft /> Previous
        </Link>
        <Link
          to="/projects/next"
          className="flex items-center gap-2 px-6 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition"
        >
          Next <FiArrowRight />
        </Link>
      </div>
    </div>
  );
};

export default ProjectDetails;
