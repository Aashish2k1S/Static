import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Process from "./components/Process";
import Blogs from "./components/Blogs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Page 1: Hero Section with clamped minimum height */}
      <div >
        <Navbar />
        <Hero />
      </div>

      {/* Divider */}
      <div className="w-full border-b border-dashed border-gray-400"></div>

      {/* Page 2: About Section */}
      <div>
        <About />
      </div>

      {/* Services Section */}
      <div >
        <Services />
      </div>

      {/* Process Section */}
      <div>
        <Process />
      </div>
      {/* Blogs Section */}
      <div>
        <Blogs />
      </div>
      {/* Contact Section */}
      <div>
        <Contact />
      </div>
      {/* Footer Section */}
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default App;