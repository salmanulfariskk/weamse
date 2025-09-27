'use client';
import React from 'react';

export default function TestimonialApp() {
  const allTestimonials = [
    
    {
      name: "Michael Chen",
      role: "Product Manager",
      content: "The analytics tools are robust and incredibly fast. It's helped us reduce decision time by over 40% and focus on innovation.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Emily Rodriguez",
      role: "UX Designer",
      content: "A beautiful, intuitive interface combined with powerful backend performance. The user experience is simply unmatched in the market.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "David Wilson",
      role: "Software Engineer",
      content: "The API documentation is clean, and integration was a breeze. We had the system up and running in less than an hour. Highly recommended.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Lisa Thompson",
      role: "CEO",
      content: "This tool is an essential asset for any scaling business. The ROI has been immediate and significantly exceeded our initial projections.",
      image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "James Parker",
      role: "Creative Director",
      content: "It freed up my team from repetitive tasks, allowing us to focus entirely on creative strategy. A major boost to productivity.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Maria Garcia",
      role: "Operations Manager",
      content: "Reliability is key, and this service has been rock-solid. The uptime and support response times are best in class. Truly impressed.",
      image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Robert Kim",
      role: "Data Scientist",
      content: "Handling complex datasets is effortless. The custom reporting feature allows us to slice data in ways we couldn't before.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Jennifer Lee",
      role: "Brand Manager",
      content: "It provides a clear, competitive advantage. We can track sentiment and react to market changes faster than ever.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Alex Turner",
      role: "Growth Specialist",
      content: "The A/B testing features are intuitive and provide statistically significant results, driving better growth decisions.",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Rachel Green",
      role: "Customer Success",
      content: "Our customer satisfaction scores have increased since implementing this solution. It genuinely helps us serve our users better.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Kevin Brown",
      role: "Sales Director",
      content: "The lead scoring model is highly accurate, enabling our sales team to prioritize the most valuable opportunities immediately.",
      image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop&crop=face"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-[#091C23] to-[#091C23] py-16 overflow-hidden ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight">
            Loved by the Industry&apos;s Best
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light">
            Discover why thousands of professionals trust our platform to transform their workflow and achieve peak performance.
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex animate-scroll gap-6">
          {allTestimonials.map((data, index) => (
            <div key={`first-${index}`} className="flex-shrink-0 w-80 h-80 bg-[#1F54644D] backdrop-blur-sm border border-gray-800 rounded-xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:bg-gray-800/80">
              <div className="flex flex-col h-full">
                <div className=" items-center mb-4">
                  <img 
                    src={data.image} 
                    alt={data.name} 
                    className="w-20 h-20 rounded-full ring-2 ring-blue-500/30 mx-auto" 
                  />
                  <div className="ml-3 text-center mt-5">
                    <p className="text-white font-semibold text-sm">Lorem Ipsum dolor</p>
                    <p className="text-slate-400 text-xs">Lorem ipsum dolr</p>
                  </div>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed flex-1">{data.content}</p>
                
              </div>
            </div>
          ))}
          
         
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 5s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}