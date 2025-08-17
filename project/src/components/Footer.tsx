import React from 'react';
import { Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-orange-400 rounded-2xl shadow-md">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-orange-300 to-orange-300 bg-clip-text text-transparent">
                HAIR COACTION
              </h3>
            </div>
            <p className="leading-relaxed max-w-md mb-8 text-gradient-orange">
              Revolutionizing hair care through personalized, AI-driven solutions 
              that understand your unique needs and deliver real results.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 group">
                <Mail className="w-5 h-5 text-gradient-orange" />
                <span className="text-gradient-orange">hello@haircoaction.com</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <Phone className="w-5 h-5 text-gradient-orange" />
                <span className="text-gradient-orange">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <MapPin className="w-5 h-5 text-gradient-orange" />
                <span className="text-gradient-orange">New York, NY</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 bg-gradient-to-r from-orange-400 via-orange-300 to-orange-300 bg-clip-text text-transparent">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#problem" className="text-gradient-orange hover:text-white">Problem</a></li>
              <li><a href="#vision" className="text-gradient-orange hover:text-white">Vision</a></li>
              <li><a href="#solution" className="text-gradient-orange hover:text-white">Solution</a></li>
              <li><a href="#team" className="text-gradient-orange hover:text-white">Team</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4 bg-gradient-to-r from-orange-400 via-orange-300 to-orange-300 bg-clip-text text-transparent">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gradient-orange hover:text-white">Hair Care Guide</a></li>
              <li><a href="#" className="text-gradient-orange hover:text-white">Community</a></li>
              <li><a href="#" className="text-gradient-orange hover:text-white">Support</a></li>
              <li><a href="#" className="text-gradient-orange hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-700 pt-8 mt-12 text-center">
          <p className="text-gradient-orange">
            © 2025 Hair Coaction. All rights reserved. Revolutionizing hair care, one person at a time.
          </p>
        </div>
      </div>
    </footer>
  );
};

