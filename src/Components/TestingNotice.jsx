import React, { useState, useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";

const TestingNotice = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setShow(false);
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity">

      <div className="relative bg-white w-[92%] max-w-md rounded-2xl shadow-2xl p-7 text-center transform transition-all duration-300 scale-100">

        {/* Close Button */}
        <button
          onClick={() => setShow(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-black transition"
        >
          <X size={20} />
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-yellow-100 p-3 rounded-full">
            <AlertTriangle className="text-yellow-600" size={26} />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          Portfolio in Testing Mode
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          This portfolio is currently under development and testing.
          Some features or pages may not function perfectly yet.
          Thank you for your patience and understanding.
        </p>

        {/* Button */}
        <button
          onClick={() => setShow(false)}
          className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-900 transition duration-200"
        >
          Got it
        </button>

      </div>
    </div>
  );
};

export default TestingNotice;