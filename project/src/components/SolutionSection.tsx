import React, { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";
import { AlertCircle, Clipboard, Apple, Activity, Shield, Zap, Sparkles } from 'lucide-react';

export const SolutionSection: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
    });
  }, []);

  const solutions = [
    {
      icon: <AlertCircle className="w-8 h-8 text-error-400" />,
      title: "Early Disease Detection",
      description: "Advanced AI-powered screening technology that identifies scalp conditions and hair follicle damage before visible symptoms appear, enabling proactive treatment.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250720-WA0041.jpg-K1oZQMz2dYR50FiMcKEvCv1CYa7rdu.jpeg",
      gradient: "from-error-500/20 to-error-400/20"
    },
    {
      icon: <Clipboard className="w-8 h-8 text-primary-400" />,
      title: "Customized Treatment Plans",
      description: "Precision-crafted protocols tailored to your unique hair DNA, scalp microbiome, lifestyle factors, and environmental exposure patterns.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250720-WA0042.jpg-0J2g0IipSYPdgAv8LyuzZ8d2n1HbR9.jpeg",
      gradient: "from-primary-500/20 to-primary-400/20"
    },
    {
      icon: <Apple className="w-8 h-8 text-success-400" />,
      title: "Lifestyle & Nutrition Guidance",
      description: "Comprehensive wellness integration combining targeted nutrition, stress management techniques, and lifestyle optimization for optimal hair health.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250720-WA0039.jpg-cxEHtnSl7HZJqblYF3uXdOEWEmZRH4.jpeg",
      gradient: "from-success-500/20 to-success-400/20"
    },
    {
      icon: <Activity className="w-8 h-8 text-secondary-400" />,
      title: "AI-Based Progress Monitoring",
      description: "Intelligent tracking system that continuously analyzes your hair health journey, automatically adjusting treatments for maximum effectiveness.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-20%20210309-if0sgD0EqA9ODlwe0FB0acjKejMSLc.png",
      gradient: "from-secondary-500/20 to-secondary-400/20"
    },
    {
      icon: <Shield className="w-8 h-8 text-accent-400" />,
      title: "Preventive Hair Care Programs",
      description: "Revolutionary protection protocols that shield your hair from environmental damage, UV exposure, and chemical stress before damage occurs.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-20%20205740-zI0HZeeTZdWoi9uAqEea8BzsnrTU7C.png",
      gradient: "from-accent-500/20 to-accent-400/20"
    },
    {
      icon: <Zap className="w-8 h-8 text-warning-400" />,
      title: "Rapid Results Technology",
      description: "Breakthrough acceleration protocols using advanced peptides and growth factors that deliver visible hair improvements in record time.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-07-20%20210829-NTWhIjcsikCwGW3nBoIG3UfYzIv197.png",
      gradient: "from-warning-500/20 to-warning-400/20"
    }
  ];

  return (
    <section id="solution" className="relative py-24 bg-gradient-to-br from-neutral-900 via-primary-900 to-neutral-800 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-secondary-500/10 to-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-accent-500/5 to-primary-500/5 rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-20" data-aos="fade-down">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-primary-400 mr-3" />
            <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-white via-primary-200 to-secondary-200 bg-clip-text text-transparent">
              Our Solution Approach
            </h2>
            <Sparkles className="w-8 h-8 text-secondary-400 ml-3" />
          </div>
          <p className="text-xl text-neutral-300 max-w-4xl mx-auto leading-relaxed">
            Revolutionary, science-backed methodologies that transform hair health through 
            <span className="text-white font-semibold"> personalized precision and cutting-edge technology</span>
          </p>
        </div>

        {/* Solution Cards */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <div 
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group relative bg-neutral-800/80 backdrop-blur-md rounded-3xl p-8 shadow-large hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:border-primary-200/20 overflow-hidden hover-lift border border-neutral-700/50"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start space-x-6">
                    {/* Solution Image */}
                    <div className="flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden shadow-medium group-hover:shadow-large transition-all duration-300">
                      <img 
                        src={solution.image}
                        alt={solution.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    
                    {/* Icon */}
                    <div className="flex-shrink-0 p-4 bg-neutral-700/80 backdrop-blur-md rounded-2xl group-hover:scale-110 group-hover:bg-neutral-600/80 transition-all duration-300">
                      {solution.icon}
                    </div>
                    
                    {/* Text Content */}
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-100 transition-colors duration-300">
                        {solution.title}
                      </h3>
                      <p className="text-neutral-300 leading-relaxed group-hover:text-neutral-200 transition-colors duration-300">
                        {solution.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-gradient-to-r from-secondary-500/20 to-primary-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16" data-aos="zoom-in">
          <button className="group relative px-12 py-4 bg-theme-primary text-white font-bold rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-large overflow-hidden hover-lift">
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <span>Start Your Transformation</span>
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-theme-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
};
