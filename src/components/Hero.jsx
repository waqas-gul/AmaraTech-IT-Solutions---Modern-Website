// components/Hero.jsx
import  { useState, useEffect, useRef } from "react";

const Hero = () => {
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      const targetValues = [15, 99.9, 100, 24];
      const duration = 3000; // 3 seconds
      const steps = 60; // 60 frames
      const stepDuration = duration / steps;

      const counters = targetValues.map((target, index) => {
        let currentStep = 0;
        const increment = target / steps;

        const timer = setInterval(() => {
          currentStep += 1;
          setCounts((prev) => {
            const newCounts = [...prev];
            if (currentStep <= steps) {
              newCounts[index] = Math.round(increment * currentStep);
            } else {
              newCounts[index] = target;
              clearInterval(timer);
            }
            return newCounts;
          });
        }, stepDuration);

        return timer;
      });

      return () => counters.forEach((timer) => clearInterval(timer));
    }
  }, [isVisible]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden bg-white dark:bg-black"
    >
      {/* Animated cyber security background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              backgroundColor: "#CB2026",
              opacity: Math.random() * 0.5 + 0.1,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          ></div>
        ))}

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(#CB2026 1px, transparent 1px), linear-gradient(90deg, #CB2026 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>

        {/* Floating elements */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-red-600 opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 300 + 50}px`,
              height: `${Math.random() * 300 + 50}px`,
              animation: `float ${
                Math.random() * 15 + 10
              }s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <span className="inline-block px-4 py-1 text-sm text-red-600 bg-red-100 rounded-full dark:bg-red-900/30 dark:text-red-400 mb-6">
              Cybersecurity & Innovation
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 dark:text-white text-black">
            Technology Innovation{" "}
            <span className=" bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-orange-500">
              Born from Purpose
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 dark:text-gray-300 text-gray-600">
            Cutting-edge cybersecurity and IT solutions for organizations
            navigating complex digital landscapes
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="#contact"
              className="px-8 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-500/30 font-medium"
            >
              Get Started
            </a>
            <a
              href="#services"
              className="px-8 py-3 rounded-lg border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
            >
              Our Services
            </a>
          </div>
        </div>

        {/* Stats section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto">
          {[
            { value: counts[0], label: "Years Experience", suffix: "+" },
            { value: counts[1], label: "Uptime Guarantee", suffix: "%" },
            { value: counts[2], label: "Clients Served", suffix: "+" },
            { value: counts[3], label: "Support", suffix: "/7" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-transparent backdrop-blur-sm p-6 rounded-xl border border-red-400 hover:border-red-600 transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="text-3xl font-bold text-red-600 mb-2">
                {stat.value}
                {stat.suffix}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
