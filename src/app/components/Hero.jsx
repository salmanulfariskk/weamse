import React from 'react';
import Image from 'next/image';

const Hero = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#091C23] to-[#091C23] font-monomaniac">
      <div className="container mx-auto px-6 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tight">
            Most Trusted Cryptocurrency Platform
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Nec faucibus ut mauris iaculis tristique dolor aliquam.
            Euismod arcu arcu aliquet laoreet blandit. Nam velit
            euismod egestas in. Sed purus.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="group relative overflow-hidden rounded-2xl shadow-2xl cursor-pointer">
            <div className="relative h-96 bg-gradient-to-br from-amber-400 to-orange-600">
              <Image
                src="/weamse.webp"
                alt="Trading App Interface"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 transition-opacity duration-300 ">
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
                    
                   <p className="text-gray-200 leading-relaxed text-center text-xl font-bold slide-up-animation absolute">
        Lorem ipsum
      </p>
                  <p className='text-gray-200'>dolor sit amet consectetur adipisicing elit. Exercitationem soluta ipsum totam reprehenderit placeat veritatis porro sunt consequatur</p>
                </div>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl shadow-2xl cursor-pointer">
            <div className="relative h-96 bg-gradient-to-br from-blue-400 to-purple-600">
              <Image
                src="/weamse.webp"
                alt="Mobile Trading"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0  transition-opacity duration-300 ">
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
                  <p className="text-gray-200 leading-relaxed text-center text-xl font-bold">
                    Lorem ipsum
                  </p>
                  <p className='text-gray-200'>dolor sit amet consectetur adipisicing elit. Exercitationem soluta ipsum totam reprehenderit placeat veritatis porro sunt consequatur</p>
                </div>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl shadow-2xl cursor-pointer">
            <div className="relative h-96 bg-gradient-to-br from-green-400 to-teal-600">
              <Image
                src="/weamse.webp"
                alt="Portfolio Management"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0  transition-opacity duration-300 ">
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
                 <p className="text-gray-200 leading-relaxed text-center text-xl font-bold">
                    Lorem ipsum
                  </p>
                  <p className='text-gray-200'>dolor sit amet consectetur adipisicing elit. Exercitationem soluta ipsum totam reprehenderit placeat veritatis porro sunt consequatur</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default Hero;

