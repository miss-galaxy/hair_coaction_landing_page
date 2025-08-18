import React, { useEffect } from "react";
import { User, Brain, Microscope, Shield, Sparkles } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export const CoreFeatures: React.FC = () => {
  // ✅ Initialize AOS
  useEffect(() => {
    AOS.init({ duration: 500, once: true, easing: "ease-in-out" });
  }, []);

  const features = [
    {
      icon: <User className="w-16 h-16 text-white" />,
      title: "Personalized Solutions",
      description:
        "Custom recommendations for your hair texture, scalp type, and length. Every treatment is designed specifically for you.",
      gradient: "from-orange-400 to-pink-500",
      hoverGradient: "from-orange-500 to-pink-600",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-16%20000600-0W9db64h07gN0YUt4Y1RDUZolEzQUg.png",
    },
    {
      icon: <Brain className="w-16 h-16 text-white" />,
      title: "AI-Powered Prevention",
      description:
        "Predict and prevent scalp issues with advanced AI technology, staying one step ahead of potential problems.",
      gradient: "from-orange-400 to-pink-500",
      hoverGradient: "from-orange-500 to-pink-600",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-16%20001654-bE40aoTkUCFLMysGL9golhbH0TuqAP.png",
    },
    {
      icon: <Microscope className="w-16 h-16 text-white" />,
      title: "Scientific Analysis",
      description:
        "In-depth lab testing and microscopic analysis to understand your hair and scalp at a cellular level.",
      gradient: "from-orange-400 to-pink-500",
      hoverGradient: "from-orange-500 to-pink-600",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250720-WA0045.jpg-jBhPRogWUL9x8JmJjaXylm0OXw7Z5A.jpeg",
    },
    {
      icon: <Shield className="w-16 h-16 text-white" />,
      title: "Protective Care",
      description:
        "Protect hair against environmental damage, UV rays, and chemical treatments for long-lasting health.",
      gradient: "from-green-400 to-teal-400",
      hoverGradient: "from-green-500 to-teal-500",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250720-WA0032.jpg-rHo8MjpwR6bnUUDA4SxAIY8uD2Qv78.jpeg",
    },
    {
      icon: <Sparkles className="w-16 h-16 text-white" />,
      title: "Premium Treatments",
      description:
        "Luxury treatments and professional-grade products to restore, strengthen, and enhance natural hair beauty.",
      gradient: "from-yellow-400 to-orange-400",
      hoverGradient: "from-yellow-500 to-orange-500",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250720-WA0043.jpg-skcaDvMiaNfM4bylwmfCprEGDndcK9.jpeg",
    },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-peach-50 via-pink-50 to-peach-100 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="text-center mb-16"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="block bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
              Core Features
            </span>
          </h2>
          <p className="text-xl text-neutral-700 max-w-4xl mx-auto leading-relaxed">
            Discover hair care solutions that combine
            <span className="text-orange-500 font-semibold">
              {" "}
              advanced science and personalized precision
            </span>{" "}
            for healthier, stronger, and more beautiful hair.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-6 shadow-lg border border-neutral-200 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 overflow-hidden"
              data-aos="zoom-in"
              data-aos-delay={index * 200} // delay for staggered effect
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.hoverGradient} opacity-10 rounded-3xl pointer-events-none`}
              ></div>
              <div className="overflow-hidden rounded-2xl mb-4">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-center mb-4">
                <div
                  className={`p-4 rounded-full bg-gradient-to-br ${feature.gradient} shadow-md transition-all duration-500`}
                >
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-center text-neutral-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-neutral-700 text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div
          className="text-center mt-16"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <button className="px-12 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold rounded-full text-lg transition-transform duration-300 transform hover:scale-105 hover:shadow-lg">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};
