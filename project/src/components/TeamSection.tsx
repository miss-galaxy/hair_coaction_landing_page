import React from 'react';

export const TeamSection: React.FC = () => {
  const teamMembers = [
    {
      name: "Vanshika Gupta",
      role: "Founder: Vision, strategy, investor relations, and brand leadership",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-15%20123943-OH5FcBkddkOtJ5jlBn84Wx1qR5c2YI.png"
    },
    {
      name: "Komal",
      role: "Co-Founder: Operations, team coordination, and execution strategy",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-15%20124001-sycFSboOEQkqCp61equ6NeF6vdCTma.png"
    },
    {
      name:"Manya Malik",
      role: "Compliance & Documentation Specialist: Legal, certification, technical evaluation, and performance oversight",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-15%20124012-3xT7kVjyyJZRFpbPm68TUy5c7XPCRV.png"
    },
    { 
      name: "Anshika",
      role: "Talent Acquisition & Operations Coordinator: Onboarding, technical assessment, and smooth internal operations",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-15%20124022-23bFGcziJmhmnq7V1zV6r9vGIix8rc.png"
    }
  ];

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent mb-4">
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Passionate experts dedicated to revolutionizing hair care with 
            <span className="text-orange-500 font-semibold"> innovation, expertise, and unwavering commitment</span>.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="group text-center transform transition-all duration-500"
            >
              {/* Photo */}
              <div className="relative mb-6 w-64 h-64 mx-auto overflow-hidden shadow-lg rounded-xl border border-gray-200 transition-all duration-500">
                <img 
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
              </div>

              {/* Name */}
              <h3 className="text-2xl font-bold text-black mb-2 transition-colors duration-300">
                {member.name}
              </h3>

              {/* Role */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
