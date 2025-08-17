import React from 'react'; 
import { ArrowRight, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-neutral-50 via-primary-50 to-secondary-50 pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-primary-400/40 to-secondary-400/40 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-secondary-400/35 to-accent-400/35 rounded-full blur-3xl animate-pulse animate-scale" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-accent-400/30 to-primary-400/30 rounded-full blur-2xl animate-pulse animate-rotate" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-10 right-1/4 w-48 h-48 bg-gradient-to-r from-warning-400/25 to-accent-400/25 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-64 h-64 bg-gradient-to-r from-success-400/20 to-secondary-400/20 rounded-full blur-3xl animate-pulse animate-scale" style={{ animationDelay: '1.5s' }}></div>
      </div>

      
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-2 h-2 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="text-left space-y-8 animate-fade-in-left">
            <div className="space-y-6">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold leading-tight">
                <span className="block bg-gradient-to-r from-neutral-800 via-primary-700 to-secondary-700 bg-clip-text text-transparent animate-slide-in-up">
                  The Hair
                </span>
                <span className="block bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
                  Health
                </span>
                
                <span className="block text-secondary-700 animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
                  Crisis
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-neutral-700 leading-relaxed max-w-2xl animate-fade-in" style={{ animationDelay: '0.6s' }}>
                Modern lifestyle challenges are creating unprecedented hair health issues. 
                <span className="text-primary-600 font-semibold"> It's time for a revolutionary, science-backed approach.</span>
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 animate-fade-in-up stagger-animation" style={{ animationDelay: '0.8s' }}>
              
              <button className="group relative px-12 py-5 bg-gradient-to-r from-pink-500 to-orange-300 text-white font-bold rounded-full text-lg transition-all duration-500 transform hover:scale-110 hover:shadow-large hover:shadow-glow overflow-hidden">
                <span className="relative z-10 flex items-center justify-center space-x-3">
                  <span>Discover Your Solution</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-500" />
                </span>
              </button>
              
              <button className="group flex items-center space-x-4 px-12 py-5 bg-white/80 backdrop-blur-md text-neutral-700 hover:bg-white hover:text-primary-600 font-bold rounded-full text-lg transition-all duration-500 hover:scale-105 hover:shadow-medium border border-neutral-200/50">
                <Play className="w-6 h-6 group-hover:scale-125 transition-transform duration-500" />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative animate-fade-in-right">
            <div className="relative z-10">
              <div className="relative w-full h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-large transform hover:scale-105 transition-transform duration-700 hover:shadow-glow">
                <img 
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-16%20001136-kWMmrykD4VasZpaJ062eAA2pP0eCPY.png"
                  alt="Hair Health Analysis"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full blur-2xl opacity-70 animate-pulse"></div>
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-full blur-2xl opacity-50 animate-pulse animate-scale" style={{ animationDelay: '1s' }}></div>
              <div className="absolute top-1/4 -right-4 w-16 h-16 bg-gradient-to-r from-warning-400 to-accent-400 rounded-full blur-xl opacity-60 animate-glow" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-1/4 -left-4 w-20 h-20 bg-gradient-to-r from-success-400 to-secondary-400 rounded-full blur-xl opacity-40 animate-rotate" style={{ animationDelay: '1.5s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
