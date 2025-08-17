import React from 'react';
import { Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250720-WA0039.jpg-cxEHtnSl7HZJqblYF3uXdOEWEmZRH4.jpeg",
      review: "Hair Coaction completely transformed my hair care routine. The personalized approach actually works!",
      rating: 5
    },
    {
      name: "Maria Garcia",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250720-WA0038.jpg-6GyQfd7a6izVuEVKpo7wWIBdfHjoQc.jpeg",
      review: "The AI recommendations helped me identify scalp issues I didn't even know I had. Amazing platform!",
      rating: 5
    },
    {
      name: "Emily Chen",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250720-WA0045.jpg-jBhPRogWUL9x8JmJjaXylm0OXw7Z5A.jpeg",
      review: "Finally, a hair care solution that understands my unique needs. The community support is incredible too.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-orange-400 to-purple-400 bg-clip-text text-transparent mb-6">
            What Our Users Say
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Real stories from people who've transformed their hair health with 
            <span className="bg-gradient-to-r from-orange-400 to-purple-400 bg-clip-text text-transparent font-semibold">
              life-changing results and renewed confidence
            </span>
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white/90 backdrop-blur-md rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-orange-300 hover:border-orange-400"
            >
              <div className="flex items-center mb-6">
                <div className="relative">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full object-cover mr-4 border-2 border-orange-400 shadow-md"
                  />
                  <div className="absolute inset-0 w-20 h-20 rounded-full bg-gradient-to-r from-orange-300/30 via-purple-300/20 to-orange-300/30"></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-orange-400 to-purple-400 bg-clip-text text-transparent">
                    {testimonial.name}
                  </h3>
                  <div className="flex space-x-1 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-orange-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed italic text-lg">
                "{testimonial.review}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


