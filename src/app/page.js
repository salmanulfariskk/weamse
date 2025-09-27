import Image from "next/image";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Testimonial from "./components/Testimonials";
import CryptoFAQ from "./components/Faqs";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
   <Header/>
   <Hero/>
   <Testimonial/>
   <CryptoFAQ/>
   <Footer/>
   </>
  );
}
