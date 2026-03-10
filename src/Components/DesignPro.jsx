import React from "react";
import background from "../assets/background.jpg";
const About = () => {
  const steps = [
    {
      number: "1",
      title: "Discovery & Strategy",
      description:
        "Understanding your business, target audience, and project goals is my first step. I gather insights through research and align on a clear strategy that ensures we’re set up for success.",
      image: background,
    },
    {
      number: "2",
      title: "Ideation & Wireframing",
      description:
        "Before diving into detailed design, I create wireframes and prototypes to map out the structure and flow, making sure that the user journey is smooth and intuitive.",
      image: background,
    },
    {
      number: "3",
      title: "Design & Development",
      description:
        "With the foundation set, I bring the product to life through high-fidelity design and collaborate closely with developers to ensure every interaction is pixel-perfect and functional.",
      image: background,
    },
    {
      number: "4",
      title: "Testing & Iteration",
      description:
        "I value feedback and use testing insights to refine the design, ensuring the final product is not only aesthetically pleasing but also highly effective and user-centered.",
      image: background,
    },
  ];

  return (
    <section className="px-6 md:px-16 lg:px-24 py-20 bg-white">

      {/* Heading */}
      <div className="max-w-3xl mb-16">
        <h1 className="text-4xl font-bold mb-4">My Design Process</h1>
        <p className="text-gray-600">
          Our process is simple. We start with your needs, create engaging experiences,
          research, experiment with ideas, and use your feedback to guide us.
        </p>
      </div>

      <div className="relative">

        {/* Vertical Line */}
        <div className="absolute left-4 top-0 w-[2px] h-full bg-gray-200"></div>

      
        <div className="space-y-20">

          {steps.map((step, index) => (
            <div key={index} className="grid md:grid-cols-2 gap-10 items-center">

              {/* Left Content */}
              <div className="relative pl-12">

                {/* Circle Number */}
                <div className="absolute left-0 top-2 w-8 h-8 flex items-center justify-center bg-black text-white rounded-full text-sm">
                  {step.number}
                </div>

                <h3 className="text-2xl font-semibold mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>

              </div>

              {/* Right Image */}
              <div className="bg-purple-100 rounded-xl p-6 flex justify-center">
                <img
                  src={step.image}
                  alt={step.title}
                  className="rounded-lg"
                />
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default About;