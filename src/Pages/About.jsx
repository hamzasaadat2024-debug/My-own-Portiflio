import React from "react";
import background from "../assets/background.jpg";
import DesignPro from "../Components/DesignPro";
import Testimonials from "../Components/Testimonials";
import Footer from "../Components/Footer"
const About = () => {

  return (
    <>
      {/* First Section: Intro + Stats */}
      <section className="px-6 md:px-16 lg:px-24 py-20 bg-white">
        <div className="mb-20 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Hi, I’m Hamza Saadat
          </h1>
          <p className="text-base text-gray-600 leading-relaxed">
            I’m a passionate Frontend Developer and IELTS Certified professional.
            My focus is on designing and building digital products that blend
            functionality with elegance, ensuring seamless user experiences
            and scalable solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl">
          <div className="bg-[#F5F3FF] rounded-2xl p-10">
            <h3 className="text-3xl font-bold text-[#A855F7] mb-2">50+</h3>
            <p className="text-lg font-semibold text-gray-900 mb-2">
              Projects Completed
            </p>
            <p className="text-sm text-gray-700">
              Helping clients worldwide by turning their ideas into reality through clean, modular code.
            </p>
          </div>

          <div className="bg-[#F5F3FF] rounded-2xl p-10">
            <h3 className="text-3xl font-bold text-[#A855F7] mb-2">5+</h3>
            <p className="text-lg font-semibold text-gray-900 mb-2">
              Years of Experience
            </p>
            <p className="text-sm text-gray-700">
              Building scalable frontend architectures and crafting UI/UX solutions.
            </p>
          </div>

          <div className="bg-[#F5F3FF] rounded-2xl p-10">
            <h3 className="text-3xl font-bold text-[#A855F7] mb-2">IELTS</h3>
            <p className="text-lg font-semibold text-gray-900 mb-2">
              Certified Professional
            </p>
            <p className="text-sm text-gray-700">
              Proud to be IELTS Certified, demonstrating strong communication skills.
            </p>
          </div>
        </div>
      </section>

      {/* Second Section: Image Card */}
       <section className="px-6 md:px-16 lg:px-24 py-20 bg-white">
      {/* Top: Full-width Image */}
      <div className="w-full mb-12">
        <img
          src={background}
          alt="Hamza Saadat"
          className="w-full h-[500px] object-cover rounded-3xl"
        />
      </div>

      <div className="max-w-4xl mx-auto">
  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
    I craft strategic, user‑focused digital products that blend functionality with elegance.
  </h2>

  <p className="text-lg text-gray-600 leading-relaxed mb-6">
    I believe every project begins with understanding the problem. Through research and 
    user‑centered design, I uncover insights that guide clear, effective solutions.
  </p>

  <p className="text-base text-gray-600 leading-relaxed">
    My methodology combines modular coding practices, responsive design principles, 
    and clear communication. The result is digital experiences that are visually compelling, 
    highly functional, and aligned with client objectives.
  </p>
</div>

    </section>

<section>
  <DesignPro/>
</section>

    <section className="px-6 md:px-16 lg:px-24 py-20 bg-white">
      {/* Section Heading */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Experience and Expertise
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          With extensive experience in frontend development and UI/UX design, 
          I’ve had the privilege of working on projects across various industries, 
          including tech, finance, and e‑commerce. Each project has added to my toolkit, 
          helping me bring a unique blend of skills to every new challenge.
        </p>
      </div>

      {/* Skills & Tools with Bullets */}
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold text-gray-900 mb-6">
          Skills & Tools
        </h3>
        <ul className="list-disc list-inside space-y-4 text-gray-700">
          <li>
            <span className="font-semibold">Frontend Development:</span> 
            Crafting responsive, modular, and scalable web applications using React, Tailwind CSS, and modern JavaScript frameworks.
          </li>
          <li>
            <span className="font-semibold">UI/UX Design:</span> 
            Designing visually appealing and user‑friendly interfaces that balance creativity with usability.
          </li>
          <li>
            <span className="font-semibold">Wireframing & Prototyping:</span> 
            Creating clear, functional wireframes and prototypes to visualize user journeys and interactions before full development.
          </li>
          <li>
            <span className="font-semibold">User Research & Testing:</span> 
            Conducting usability testing to validate design decisions, identify potential issues, and refine interactions for optimal functionality.
          </li>
          <li>
            <span className="font-semibold">Tools:</span> 
            React, Tailwind CSS, Figma, GitHub, Adobe XD, and more.
          </li>
        </ul>
      </div>
    </section>

<section>
<Testimonials/>
<Footer/>
</section>
    </>
  );
};

export default About;
















