import React, { useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import testimonialsData from "../Data/testimonialsData";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === testimonialsData.length - 1 ? 0 : prev + 1
    );
  };

  const { quote, name, role, image } = testimonialsData[currentIndex];

  return (
    <section className="px-6 md:px-16 lg:px-24 py-16 ">
     

      {/* Testimonial Card */}
      <div className="bg-white rounded-xl shadow-md p-8 relative">
        <FaQuoteLeft className="text-purple-600 text-2xl mb-4" />
        <p className="text-gray-700 mb-6">{quote}</p>

        <div className="flex items-center gap-4">
          <img
            src={image}
            alt={name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h4 className="font-semibold text-gray-900">{name}</h4>
            <p className="text-sm text-gray-600">{role}</p>
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={prevTestimonial}
            className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-100 transition"
          >
            <FiChevronLeft />
          </button>
          <button
            onClick={nextTestimonial}
            className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-100 transition"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
