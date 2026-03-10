import React from "react";
import { useForm } from "react-hook-form";
import { FaLinkedin, FaBehance, FaDribbble, FaInstagram, FaTwitter,
   FaFigma } from "react-icons/fa";
import Footer from "../Components/Footer";
const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    // You can send data to backend or email service here
  };

  return (

    <> 
    <section className="md:px-16 lg:px-24 py-20 ">
  {/* Header Section */}
  <div className="max-w-3xl mx-auto mb-12">
    <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
      Let’s Bring Your Idea to Life!
    </h1>
    <p className="text-lg text-gray-500">
      Have a project in mind or want to discuss a design idea? Let’s talk.
    </p>
  </div>

  {/* Contact Card */}
  <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-gray-200 p-10 shadow-sm">
    <form className="space-y-6">
      {/* Row 1: Name + Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your Name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 placeholder-gray-400"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your Email Address"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Subject */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 mb-2">
          Subject
        </label>
        <input
          type="text"
          placeholder="Enter Subject"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 placeholder-gray-400"
        />
      </div>

      {/* Message */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 mb-2">
          Message
        </label>
        <textarea
          rows="6"
          placeholder="Enter your Message"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 placeholder-gray-400"
        ></textarea>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="px-8 py-3 bg-gray-900 text-white font-semibold rounded-full hover:bg-purple-500 transition-colors"
      >
        Send Message
      </button>
    </form>
  </div>
</section>





     <section className="px-6 md:px-16 lg:px-24 py-20 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        
        {/* First Card: Contact Details */}
        <div className="bg-white rounded-2xl border border-gray-200 p-10 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12 text-[#1A1A1A]">
            {/* Column 1 */}
            <div>
              <p className="text-sm font-semibold mb-1">Email</p>
              <a
                href="mailto:hello@pentaclay.com"
                className="text-sm text-[#1A1A1A] underline"
              >
                hello@pentaclay.com
              </a>
            </div>
            <div>
              <p className="text-sm font-semibold mb-1">Get Support</p>
              <a href="#" className="text-sm text-[#1A1A1A] underline">
                Let’s Chat with us
              </a>
            </div>

            {/* Column 2 */}
            <div>
              <p className="text-sm font-semibold mb-1">Visit my office</p>
              <p className="text-sm text-[#1A1A1A]">
                18 Metro DG, California, USA
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold mb-1">Schedule a meeting</p>
              <a href="#" className="text-sm text-[#1A1A1A] underline">
                Book here
              </a>
            </div>
          </div>
        </div>

        {/* Second Card: Social Media */}
        <div className="bg-white rounded-2xl border border-gray-200 p-10 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Follow Me</h2>
          <div className="grid grid-cols-3 gap-8 justify-items-center">
            {/* Each icon inside a circular badge */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:scale-110 transition-transform hover:text-blue-700"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="https://behance.net"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:scale-110 transition-transform hover:text-blue-500"
            >
              <FaBehance size={24} />
            </a>
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:scale-110 transition-transform hover:text-pink-500"
            >
              <FaDribbble size={24} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:scale-110 transition-transform hover:text-pink-600"
            >
              <FaInstagram size={24} />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:scale-110 transition-transform hover:text-black"
            >
              <FaTwitter size={24} />
            </a>
            <a
              href="https://figma.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:scale-110 transition-transform hover:text-green-600"
            >
              <FaFigma size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>

<Footer/>
</>
  );
};

export default Contact;
