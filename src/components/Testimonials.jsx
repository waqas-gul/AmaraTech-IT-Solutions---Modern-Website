// components/Testimonials.jsx
import React, { useState, useEffect } from "react";

const Testimonials = () => {
  const testimonials = [
    {
      quote:
        "AmaraTech implemented advanced security measures that transformed our research infrastructure protection. Their team demonstrated exceptional expertise in cybersecurity that exceeded our expectations.",
      author: "National Institutes of Health",
      role: "Government Client",
      logo: (
        <svg
          className="w-10 h-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
    },
    {
      quote:
        "Their AI-powered security solutions helped us protect global financial operations with exceptional reliability. The implementation was seamless and the results were immediately noticeable.",
      author: "World Bank",
      role: "Financial Institution",
      logo: (
        <svg
          className="w-10 h-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      quote:
        "The cybersecurity framework developed by AmaraTech has become an industry standard across multiple sectors. Their innovative approach to threat detection is unparalleled in the market.",
      author: "Wells Fargo",
      role: "Banking Client",
      logo: (
        <svg
          className="w-10 h-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState("next");

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection("next");
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToSlide = (index) => {
    setDirection(index > activeIndex ? "next" : "prev");
    setActiveIndex(index);
  };

  const goToNext = () => {
    setDirection("next");
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrev = () => {
    setDirection("prev");
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section
      id="testimonials"
      className="py-20 bg-gray-50 dark:bg-[#191919] transition-colors duration-500"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white">
            Client <span className="text-[#CB2026]">Testimonials</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Hear what our valued clients have to say about our services and
            solutions
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white dark:bg-black p-8 rounded-xl border border-red-400 shadow-lg relative">
                    <div className="absolute top-6 right-6 text-5xl text-[#CB2026] opacity-20">
                      "
                    </div>

                    <div className="flex items-start mb-6">
                      <div className="w-14 h-14 bg-gradient-to-r from-[#CB2026] to-purple-600 rounded-full flex items-center justify-center text-white mr-4 flex-shrink-0">
                        {testimonial.logo}
                      </div>
                      <div>
                        <p className="font-bold text-lg text-gray-800 dark:text-white">
                          {testimonial.author}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 text-lg italic relative z-10">
                      {testimonial.quote}
                    </p>

                    <div className="flex mt-8">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "bg-[#CB2026] scale-125"
                    : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            className="absolute left-0 top-1/2 cursor-pointer transform -translate-y-1/2 -translate-x-4 bg-white dark:bg-black p-3 rounded-full border border-gray-200 dark:border-gray-800 shadow-md hover:border-[#CB2026] dark:hover:border-[#CB2026] transition-all duration-300 hover:scale-110 group"
            onClick={goToPrev}
            aria-label="Previous testimonial"
          >
            <svg
              className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-[#CB2026]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white dark:bg-black p-3 rounded-full border border-gray-200 dark:border-gray-800 shadow-md hover:border-[#CB2026] dark:hover:border-[#CB2026] transition-all duration-300 hover:scale-110 group"
            onClick={goToNext}
            aria-label="Next testimonial"
          >
            <svg
              className="w-5 h-5 text-gray-600  dark:text-gray-300 cursor-pointer group-hover:text-[#CB2026]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap justify-center gap-6 items-center bg-white dark:bg-black p-6 rounded-xl border border-red-400  shadow-md">
            {[
              "World Bank",
              "Wells Fargo",
              "NIH",
              "Coupang",
              "IMO Tech Solutions",
            ].map((client, index) => (
              <div
                key={index}
                className="px-4 py-2 bg-gray-50 dark:bg-[#191919] rounded-lg border border-red-400  hover:border-[#CB2026] transition-all duration-300"
              >
                <span className="font-medium text-gray-800 dark:text-gray-200">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
