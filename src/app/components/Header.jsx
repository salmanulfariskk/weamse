"use client";
import { useState } from "react";
import { ChevronRight, Play, Shield, TrendingUp } from 'lucide-react';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className=" text-white">
            <nav className="flex items-center justify-around px-6 py-4  -md fixed w-full top-0 z-50">
                <div className="text-2xl font-bold flex items-center">
                <img src="/logo.jpg" alt="" className="w-10 h-10" />
                    BitNow
                </div>

                <ul className="hidden md:flex items-center space-x-6">
                    <li><a href="#" className="hover:text-blue-400">Home</a></li>
                    <li><a href="#" className="hover:text-blue-400">About Us</a></li>
                    <li><a href="#" className="hover:text-blue-400">Services</a></li>
                    <li><a href="#" className="hover:text-blue-400">Page</a></li>
                    <li><a href="#" className="hover:text-blue-400">News</a></li>
                    <li><a href="#" className="hover:text-blue-400">Contact Us</a></li>

                    <button className="hidden md:block bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg">
                        Get Started
                    </button>
                </ul>


                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden focus:outline-none"
                >
                    ☰
                </button>
            </nav>

            {menuOpen && (
                <div className="md:hidden absolute top-16 left-0 w-full b px-6 py-4 space-y-3 z-40 bg-gradient-to-b from-[#091C23] to-[#091C23]">
                    <a href="#" className="block hover:text-blue-400">Home</a>
                    <a href="#" className="block hover:text-blue-400">About Us</a>
                    <a href="#" className="block hover:text-blue-400">Services</a>
                    <a href="#" className="block hover:text-blue-400">Page</a>
                    <a href="#" className="block hover:text-blue-400">News</a>
                    <a href="#" className="block hover:text-blue-400">Contact Us</a>
                    <button className="w-full bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg mt-2">
                        Get Started
                    </button>
                </div>
            )}

            <section className="relative h-screen flex items-center">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: "url('/header.jpg')" }}
                />

                <div className="absolute inset-0 bg-black/50"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full h-full">
                    <div className="grid lg:grid-cols- gap-12  h-full">

                        <div className="space-y-8 flex flex-col justify-center h-full ">
                            <div className="space-y-10 mt-[200px] relative">
                                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                                    <p className="w-full font-monomaniac">Ultrices ut etiam
                                        vulputate ante congue
                                        jokichna na
                                        <span className=" text-blue-400 animate-bounce">
                                        Lorem Ipsum
                                    </span>
                                    </p>
                                    
                                </h1>
                                <button className="absolute bottom-40 right-0 mt-4 mr-4 bg-blue-400 px-2 py-2 rounded-full">
                                    Comprehensive support
                                </button>
                                <button className="absolute bottom-0 right-44 mt-4 mr-4 bg-blue-400 px-2 py-2 rounded-full">
                                    Sustainable growth
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <button className="bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all transform hover:scale-105 flex items-center space-x-2">
                                    <span>Learn More</span>
                                    <ChevronRight size={20} />
                                </button>

                                <button className="flex items-center space-x-2 px-8 py-4 border border-cyan-400/50 rounded-lg hover:border-cyan-400 transition-colors group">
                                    <Play size={20} className="text-cyan-400 group-hover:text-white transition-colors" />
                                    <span>Watch Video</span>
                                </button>
                            </div>
                        </div>

                        <div className="hidden lg:block"></div>
                    </div>
                </div>
            </section>


            <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-15px); }
          75% { transform: translateY(-15px) translateX(5px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
        </div>
    );
}