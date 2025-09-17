// components/About.jsx
import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 bg-gray-50 dark:bg-[#191919] transition-colors duration-500"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-800 dark:text-white">
          About <span className="text-[#CB2026]">AmaraTech</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Leadership Card */}
          <div className="relative group">
            <div className="absolute -inset-3 bg-gradient-to-r from-[#CB2026] to-purple-600 rounded-xl opacity-20 blur-lg group-hover:opacity-30 transition-all duration-700"></div>
            <div className="relative bg-white dark:bg-black p-8 rounded-xl border border-red-400  backdrop-blur-sm">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#CB2026] to-purple-600 flex items-center justify-center mr-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                  Leadership
                </h3>
              </div>
              <p className="mb-6 leading-relaxed text-gray-600 dark:text-gray-300">
                Alieu "Ali" Kamara is a distinguished technology leader and
                cybersecurity expert with over 15 years of proven experience
                driving digital transformation and security innovation across
                both public and private sectors.
              </p>
              <p className="mb-8 leading-relaxed text-gray-600 dark:text-gray-300">
                As Chief Technology Officer and Founder of AmaraTech IT
                Solutions LLC, with offices in Washington, DC and strategic
                expansion across the African region, he combines strategic
                vision with hands-on technical expertise.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-100 dark:bg-[#191919] p-4 rounded-lg border border-red-400 flex flex-col items-center justify-center transform transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <h4 className="font-bold text-[#CB2026] text-xl">15+</h4>
                  <p className="text-sm mt-1 text-gray-500 dark:text-gray-400">
                    Years Experience
                  </p>
                </div>
                <div className="bg-gray-100 dark:bg-[#191919] p-4 rounded-lg border border-red-400 flex flex-col items-center justify-center transform transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <h4 className="font-bold text-[#CB2026] text-xl">99.9%</h4>
                  <p className="text-sm mt-1 text-gray-500 dark:text-gray-400">
                    Uptime Guarantee
                  </p>
                </div>
                <div className="bg-gray-100 dark:bg-[#191919] p-4 rounded-lg border border-red-400 flex flex-col items-center justify-center transform transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <h4 className="font-bold text-[#CB2026] text-xl">Global</h4>
                  <p className="text-sm mt-1 text-gray-500 dark:text-gray-400">
                    Reach
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Experience Highlights Card */}
          <div className="bg-white dark:bg-black p-8 rounded-xl border border-red-400  backdrop-blur-sm">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#CB2026] to-purple-600 flex items-center justify-center mr-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                Experience Highlights
              </h3>
            </div>
            <ul className="space-y-6">
              <li className="flex items-start group">
                <div className="w-3 h-3 rounded-full mt-1.5 mr-4 bg-[#CB2026] flex-shrink-0 group-hover:animate-pulse"></div>
                <div>
                  <h4 className="font-bold text-lg group-hover:text-[#CB2026] transition-colors duration-300 text-gray-800 dark:text-white">
                    Security Manager
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Office of the Chief Information Officer at the National
                    Institutes of Health (NIH)
                  </p>
                </div>
              </li>
              <li className="flex items-start group">
                <div className="w-3 h-3 rounded-full mt-1.5 mr-4 bg-[#CB2026] flex-shrink-0 group-hover:animate-pulse"></div>
                <div>
                  <h4 className="font-bold text-lg group-hover:text-[#CB2026] transition-colors duration-300 text-gray-800 dark:text-white">
                    Senior Security Engineer
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    World Bank's Office of Information Security
                  </p>
                </div>
              </li>
              <li className="flex items-start group">
                <div className="w-3 h-3 rounded-full mt-1.5 mr-4 bg-[#CB2026] flex-shrink-0 group-hover:animate-pulse"></div>
                <div>
                  <h4 className="font-bold text-lg group-hover:text-[#CB2026] transition-colors duration-300 text-gray-800 dark:text-white">
                    Senior Leadership
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Prominent Silicon Valley e-commerce organizations
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
