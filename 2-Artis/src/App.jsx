import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Process from "./components/Process";
import Blogs from "./components/Blogs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const App = () => {
  let count = { value: 0 };

  useGSAP(() => {

    let tl = gsap.timeline({ paused: true });
    let tl2 = gsap.timeline({ paused: true });

    tl.set(
      ['#main', '#section1', '#section2', '#section3', '#section4', '#section5', '#section6', '#section7'],
      { display: 'none' }
    ).to(count,
      {
        value: 100, duration: 3, onUpdate: () => {
          document.querySelector('#loader #loader-count h2').textContent = `${Math.round(count.value)}%`;
        }
      }
    ).to('#loader',
      { yPercent: '-100', duration: 1, display: 'none', ease: 'linear' },

    ).set(
      ['#main', '#section1', '#section2', '#section3', '#section4', '#section5', '#section6', '#section7'],
      { display: 'block', onComplete: () => { tl2.play(); } },
      "-=0.5"
    );

    tl.play();

    tl2.fromTo(
      ['#logo', '#navMenu', '#navBtn'],
      { yPercent: '-100', opacity: 0 },
      { yPercent: 0, opacity: 1, delay: 1, duration: 1, stagger: 0.2 }
    ).fromTo('.anime',
      { yPercent: '-100', opacity: 0 },
      { yPercent: 0, opacity: 1, stagger: 0.2 },
      "-=1"
    ).fromTo('#heroImg',
      { scale: '0.5', opacity: 0 },
      { scale: '1', opacity: 1, duration: 1, ease: 'expo.out' },
      "<"
    ).fromTo(
      '#card',
      { x: 100 }, 
      {
        x: 0,
        scrollTrigger: //'#card',
        {
          trigger: '#card',
          start: 'top 30%',
          end: 'bottom 50%',
          scrub: true,
          markers: true,
          pin: true,
        }
      }
    );

  });


  return (
    <div className="relative">
      <div id="loader" className="absolute z-2 bg-black h-screen w-screen flex justify-center items-center">
        <div id="loader-count">
          <h2 className="text-white text-2xl">0%</h2>
        </div>
      </div>
      <div id="main" className="min-h-screen bg-white">
        {/* Page 1: Hero Section with clamped minimum height */}
        <div id="section1">
          <Navbar />
          <Hero />
        </div>

        {/* Divider */}
        <div className="w-full border-b border-dashed border-gray-400"></div>

        {/* Page 2: About Section */}
        <div id="section2">
          <About />
        </div>

        {/* Services Section */}
        <div id="section3">
          <Services />
        </div>

        {/* Process Section */}
        <div id="section4">
          <Process />
        </div>
        {/* Blogs Section */}
        <div id="section5">
          <Blogs />
        </div>
        {/* Contact Section */}
        <div id="section6">
          <Contact />
        </div>
        {/* Footer Section */}
        <div id="section7">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default App;