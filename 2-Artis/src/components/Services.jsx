import { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";

const Services = () => {
  // Set initial state to 0 (Web Design expanded by default).
  const [activeService, setActiveService] = useState(-1);

  const services = [
    {
      id: "01",
      title: "Web Design",
      description:
        "Focuses on the aesthetic and user experience of a website, creating visually appealing and intuitive layouts. It involves aspects like graphic design, typography, and color scheme.",
      image:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "02",
      title: "Web Development",
      description:
        "Involves the coding and programming that makes a website functional and interactive.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "03",
      title: "Branding",
      description:
        "Crafting unique visual identities, logos, guidelines, and strategic brand positioning that resonate with your global target audience.",
      image:
        "https://images.unsplash.com/photo-1600508774634-4e11d34730e2?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "04",
      title: "Product Design",
      description:
        "Transforming complex problems into intuitive user journeys, wireframes, functional prototypes, and polished digital product interfaces.",
      image:
        "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <section className="bg-[#121212] text-white py-20 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-5xl mx-auto w-full">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold bg-[#222222] text-gray-300 rounded-md border border-gray-800">
            <Layers size={14} /> Services
          </span>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Your Needs, Our Expertise
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Your Vision, Our Expertise — Together, we bring ideas to life with tailored
            solutions that deliver real results. Let’s build something amazing.
          </p>
        </div>

        {/* Accordion Container with onMouseLeave resetting back to index 0 */}
        <div
          onMouseLeave={() => setActiveService(-1)}
          className="border-t border-gray-800/80"
        >
          {services.map((service, index) => {
            const isActive = activeService === index;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveService(index)}
                className="relative border-b border-gray-800/80 py-8 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  {/* Left Column: Number, Title & Description */}
                  <div className="flex gap-4 sm:gap-6 max-w-2xl">
                    <span className="text-gray-500 font-medium text-sm sm:text-base pt-1">
                      {service.id}
                    </span>

                    <div className="flex flex-col">
                      <h3
                        className={`text-2xl sm:text-4xl font-bold transition-colors duration-300 ${isActive
                            ? "text-[#d1684c]"
                            : "text-white group-hover:text-[#d1684c]"
                          }`}
                      >
                        {service.title}
                      </h3>

                      {/* Expandable Description */}
                      <div
                        className={`grid transition-all duration-300 ease-in-out ${isActive
                            ? "grid-rows-[1fr] opacity-100 mt-4"
                            : "grid-rows-[0fr] opacity-0 overflow-hidden"
                          }`}
                      >
                        <p className="overflow-hidden text-gray-400 text-sm sm:text-base leading-relaxed max-w-lg">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Floating Hover/Active Image Preview (Desktop) */}
                  {isActive && (
                    <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/4 -translate-y-1/2 pointer-events-none z-10 transition-all duration-500 transform -rotate-3 hover:rotate-0">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-64 h-64 sm:w-72 sm:h-72 object-cover rounded-2xl shadow-2xl border-4 border-[#222]"
                      />
                    </div>
                  )}

                  {/* Right Column: Circular Arrow Button */}
                  <div className="self-end md:self-start pt-1">
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${isActive
                          ? "bg-[#c25e43] border-[#c25e43] text-white"
                          : "border-gray-700 text-gray-400 group-hover:border-[#c25e43] group-hover:bg-[#c25e43] group-hover:text-white"
                        }`}
                    >
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;