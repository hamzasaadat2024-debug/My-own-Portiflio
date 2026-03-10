import React, { useState,useEffect } from "react";
import { FiArrowUpRight, FiGithub, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { SiVercel, SiReact, SiTailwindcss } from "react-icons/si";
import { FaLinkedin, FaTwitter, FaInstagram, FaDribbble, FaBehance, FaFigma, FaPalette, FaRegLightbulb, 
  FaCogs, FaQuoteLeft, FaHandsHelping, FaUsers,FaShapes, FaUserCog } from "react-icons/fa";
import { Link } from "react-router-dom";
import project1 from "../assets/project1.png";
import khani from "../assets/khani.jpg";
import project2 from "../assets/project2.png";
import Testimonials from "../Components/Testimonials";
import Footer from "../Components/Footer";
import { MdOutlineDesignServices } from "react-icons/md"; 
// import React, { useState,  } from "react";
import { motion } from "motion/react";
import { Github } from "lucide-react";





const Home = () => {
  const fullName = "Hamza Saadat";
const [displayText, setDisplayText] = useState("");
const [isDeleting, setIsDeleting] = useState(false);

useEffect(() => {
  const speed = isDeleting ? 60 : 120;

  const timer = setTimeout(() => {
    if (!isDeleting) {
      setDisplayText(fullName.substring(0, displayText.length + 1));

      if (displayText === fullName) {
        setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      setDisplayText(fullName.substring(0, displayText.length - 1));

      if (displayText === "") {
        setIsDeleting(false);
      }
    }
  }, speed);

  return () => clearTimeout(timer);
}, [displayText, isDeleting]);
  const [active, setActive] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section className="flex flex-col justify-center min-h-screen bg-white px-6 md:px-16 lg:px-24">
        {/* Availability badge and  */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></span>
          <span className="text-sm text-gray-600">Available for New projects</span>
        </div>

        {/* Main heading */}
       <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 text-left">
  Hey, I am{" "}
  <motion.span className="text-purple-600">
    {displayText}
  </motion.span>

  <motion.span
    animate={{ opacity: [0, 1, 0] }}
    transition={{ duration: 1, repeat: Infinity }}
  >
    |
  </motion.span>
</h1>
        <h2 className="text-xl md:text-2xl text-purple-600 font-semibold mb-6 text-left">
          a Frontend Developer
        </h2>

        {/* Description */}
        <p className="max-w-xl text-gray-600 mb-8 text-base md:text-lg text-left">
          I'm Hamza Saadat, a UI/UX and Product Designer plus Frontend Developer driven by user-centered
          solutions that connect and inspire. 12-years of industry experience.
        </p>

        {/* Call-to-action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <Link
            to="/about"
            className="group flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-full font-medium transition hover:bg-black"
          >
            About Me
            <FiArrowUpRight className="transition-transform duration-300 rotate-45 group-hover:rotate-0" />
          </Link>

          <Link
            to="/projects"
            className="group flex items-center gap-2 border border-gray-400 px-6 py-3 rounded-full font-medium transition hover:bg-black hover:text-white"
          >
            Explore Works
            <FiArrowUpRight className="transition-transform duration-300 rotate-45 group-hover:rotate-0" />
          </Link>
        </div>
      </section>




      
<section className="px-6 md:px-16 lg:px-24 py-16 bg-white">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
      Recent Works
    </h2>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {/* Project 1 */}
    <div className="rounded-2xl border border-gray-200 shadow-lg overflow-hidden transform hover:scale-105 hover:-rotate-1 hover:shadow-2xl transition duration-500 ease-in-out">
      <img src={project1} alt="Project 1" className="w-full h-64 md:h-72 object-cover" />
      <div className="p-4 flex justify-between items-center">
        <h3 className="font-semibold text-gray-800">Energy Dashboard</h3>
        <div className="flex gap-4">
          <a
            href="https://github.com/hamzasaadat2024-debug/VitalFlow"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-black transition-transform duration-300 ease-out"
          >
            <Github size={28} strokeWidth={1.5} />
          </a>
          <a
            href="https://vital-flow-one.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 hover:text-black transition-transform duration-300 ease-out"
          >
            <FiArrowUpRight size={28} />
          </a>
        </div>
      </div>
    </div>

    {/* Project 2 */}
    <div className="rounded-2xl border border-gray-200 shadow-lg overflow-hidden transform hover:scale-105 hover:rotate-1 hover:shadow-2xl transition duration-500 ease-in-out">
      <img src={project2} alt="Project 2" className="w-full h-64 md:h-72 object-cover" />
      <div className="p-4 flex justify-between items-center">
        <h3 className="font-semibold text-gray-800">Star Medical Lab</h3>
        <div className="flex gap-4">
          <a
            href="https://github.com/hamzasaadat2024-debug/star-medical-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-black transition-transform duration-300 ease-out"
          >
            <Github size={28} strokeWidth={1.5} />
          </a>
          <a
            href="https://star-medical-lab.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 hover:text-black transition-transform duration-300 ease-out"
          >
            <FiArrowUpRight size={28} />
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Brands + Social Section */}
      <section className="px-6 md:px-16 lg:px-24 py-16 bg-gray-50 rounded-2xl">
  <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
    {/* Left side: Brands / Tools */}
    <div className="flex flex-col items-start">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
        Trusted by brands & platforms
      </h2>
      <div className="flex flex-wrap gap-6 text-4xl text-gray-700">
        <SiVercel />
        <FiGithub />
        <FaFigma />
        <SiReact />
        <SiTailwindcss />
      </div>
    </div>

          {/* Right side: Social icons */}
          <div className="grid grid-cols-3 gap-6 text-3xl text-gray-700">
      <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition">
        <FaLinkedin />
      </a>
      <a href="https://github.com/hamzasaadat2024-debug" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition">
        <FiGithub />
      </a>
      <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition">
        <FaTwitter />
      </a>
      <a href="https://instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition">
        <FaInstagram />
      </a>
      <a href="https://dribbble.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition">
        <FaDribbble />
      </a>
      <a href="https://dribbble.com/hamza-saadat-sabawon" target="_blank" rel="noopener noreferrer" className="hover:text-purple-600 transition">
        <FaBehance />
      </a>
    </div>
        </div>
      </section>













<section className="px-6 md:px-16 lg:px-24 py-16 bg-white">
  {/* Header */}
  <div className="mb-10">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
      Services I Provide
    </h2>
    <p className="text-gray-600 max-w-2xl">
      Pushing the limits of innovation with services that redefine possibilities.
    </p>
  </div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
  {/* UI/UX Design */}
  <div className="bg-[#F5F3FF] rounded-2xl p-8 flex flex-col items-start shadow hover:shadow-lg transition">
    <MdOutlineDesignServices className="text-[#A855F7] text-3xl mb-4" />
    <h3 className="text-xl font-bold text-gray-900 mb-2">UI/UX Design</h3>
    <p className="text-sm text-gray-600 leading-relaxed">
      Crafting user-centered, visually stunning interfaces that resonate.
    </p>
  </div>

  {/* Brand Design */}
  <div className="bg-[#F5F3FF] rounded-2xl p-8 flex flex-col items-start shadow hover:shadow-lg transition">
    <FaUsers className="text-[#A855F7] text-3xl mb-4" />
    <h3 className="text-xl font-bold text-gray-900 mb-2">Brand Design</h3>
    <p className="text-sm text-gray-600 leading-relaxed">
      Creates visual identities and develops brand strategies for tech companies worldwide.
    </p>
  </div>

  {/* Product Design */}
  <div className="bg-[#F5F3FF] rounded-2xl p-8 flex flex-col items-start shadow hover:shadow-lg transition">
    <FaShapes className="text-[#A855F7] text-3xl mb-4" />
    <h3 className="text-xl font-bold text-gray-900 mb-2">Product Design</h3>
    <p className="text-sm text-gray-600 leading-relaxed">
      End-to-end design process, from ideation to prototyping and usability testing.
    </p>
  </div>

  {/* Design Consultancy */}
  <div className="bg-[#F5F3FF] rounded-2xl p-8 flex flex-col items-start shadow hover:shadow-lg transition">
    <FaUserCog className="text-[#A855F7] text-3xl mb-4" />
    <h3 className="text-xl font-bold text-gray-900 mb-2">Design Consultancy</h3>
    <p className="text-sm text-gray-600 leading-relaxed">
      Provide design consultancy for any digital product related person.
    </p>
  </div>
</div>


</section>





  {/* Testimonials Section */}
      <Testimonials />



<section className="px-6 md:px-16 lg:px-24 py-16 bg-gradient-to-r from-purple-100 to-purple-200 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-10">
  {/* Left side: Text + CTA */}
  <div className="flex flex-col items-start max-w-lg">
    <h3 className="text-lg font-medium text-gray-700 mb-2">
      Have a project idea in mind?
    </h3>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
      Let’s Discuss about the Project Details
    </h2>
    <Link
      to="/contact"
      className="group flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-full font-medium shadow-md hover:bg-black transition"
    >
      Book a Meeting
      <FiArrowUpRight className="transition-transform duration-300 rotate-45 group-hover:rotate-0" />
    </Link>
  </div>

  {/* Right side: Human element */}
  <div className="relative">
    <img
      src={khani}
      alt="Thinking pose"
      className="w-64 h-auto rounded-xl object-cover"
    />
    {/* Thought bubble */}
    <div className="absolute -top-6 -right-6 w-16 h-16 bg-purple-500 text-white flex items-center justify-center rounded-full shadow-lg">
      ?
    </div>
  </div>
</section>


 <Footer />

    </>
  );
};

export default Home;
