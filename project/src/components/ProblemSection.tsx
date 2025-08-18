
import React, { useEffect } from "react";
import { AlertTriangle, Brain, Users, Zap } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export const ProblemSection: React.FC = () => {
  // ✅ Initialize AOS
  useEffect(() => {
    AOS.init({ duration: 500, once: true });
  }, []);

  const solutions = [
    {
      icon: <AlertTriangle className="w-8 h-8 text-red-500" />,
      title: "Environmental Stress",
      description:
        "Daily exposure to pollution, UV rays, and chemicals weakens your scalp and damages hair follicles over time.",
    },
    {
      icon: <Brain className="w-8 h-8 text-pink-500" />,
      title: "Smart Personalized Care",
      description:
        "AI-driven insights analyze your scalp, lifestyle, and DNA to create treatments tailored specifically for you.",
    },
    {
      icon: <Users className="w-8 h-8 text-purple-500" />,
      title: "One-Size Solutions Fail",
      description:
        "Generic products overlook individual differences like hair type, curl pattern, and scalp sensitivity.",
    },
    {
      icon: <Zap className="w-8 h-8 text-orange-500" />,
      title: "Accelerated Hair Recovery",
      description:
        "Advanced treatments nourish follicles, promoting stronger, healthier, and faster hair growth.",
    },
  ];

  return (
    <section
      id="problem"
      className="py-24 bg-gradient-to-br from-pink-50 via-white to-orange-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Side - Image */}
          <div
            className="relative order-2 lg:order-1"
            data-aos="zoom-in" // 
          >
            <div className="relative z-10">
              <div className="w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl hover-lift">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250720-WA0031.jpg-PyIPCZ95ECDWhZzPct81TkgLuoTKuW.jpeg"
                  alt="Hair Health Crisis"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Decorative Background Glows */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-r from-pink-300/30 to-orange-300/30 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-r from-orange-300/20 to-pink-300/20 rounded-full blur-2xl"></div>
            </div>
          </div>

          <div
            className="space-y-10 order-1 lg:order-2"
            data-aos="fade-left" //  whole block fades in
          >
            
            <div className="text-center lg:text-left" data-aos="fade-up">
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-neutral-900 mb-8 leading-tight">
                <span className="block bg-gradient-to-r from-pink-600 via-red-600 to-orange-600 bg-clip-text text-transparent">
                  Revolutionary
                </span>
                <span className="block bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent mt-2">
                  Hair Science
                </span>
              </h2>

              <p className="text-lg sm:text-xl text-neutral-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Harness the power of cutting-edge science and AI insights to
                <span className="text-pink-600 font-semibold">
                  {" "}
                  redefine hair care
                </span>
                . Say goodbye to guesswork and hello to solutions that truly
                deliver results.
              </p>
            </div>

            
            <div className="space-y-6">
              {solutions.map((solution, index) => (
                <div
                  key={index}
                  className="group flex items-start space-x-6 p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-neutral-200/50 hover:border-pink-200"
                  data-aos="fade-up"
                  data-aos-delay={index * 200} // 👈 delay makes each card pop one by one
                >
                  <div className="flex-shrink-0 p-3 bg-gradient-to-r from-pink-50 to-orange-50 rounded-xl shadow-inner group-hover:scale-110 transition-all duration-300">
                    {solution.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-neutral-900 mb-2 group-hover:text-pink-600 transition-colors duration-300">
                      {solution.title}
                    </h3>

                    <p className="text-neutral-700 leading-relaxed text-base group-hover:text-neutral-900 transition-colors duration-300">
                      {solution.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
