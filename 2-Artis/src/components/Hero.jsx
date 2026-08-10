import { ChevronRight, Play } from "lucide-react";

const Hero = () => {
    return (
        <div className="relative pt-40 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-between">
            {/* Hero Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full my-auto">
                {/* Left Content Area */}
                <section className="flex flex-col items-start justify-center text-left">
                    <p className="anime px-3 py-1 text-xs sm:text-sm font-medium bg-gray-200 text-gray-800 rounded-md">
                        Creative Ideas That Inspire Growth
                    </p>

                    <h1 className="anime mt-4 sm:mt-6 text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-gray-900">
                        World's Best Creative Agency Team
                    </h1>

                    <p className="anime text-gray-600 text-base sm:text-lg mt-4 sm:mt-6 max-w-xl leading-relaxed">
                        World’s best creative agency team – crafting legendary brands
                        through bold ideas, strategic genius, and flawless execution that
                        dominates the global stage.
                    </p>

                    {/* Action Buttons */}
                    <div className="anime mt-6 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
                        {/* Get Started Button */}
                        <button className="relative px-6 py-3 bg-black text-white rounded-lg group cursor-pointer overflow-hidden shadow-sm hover:bg-gray-900 transition-colors">
                            <div className="h-6 overflow-hidden">
                                <div className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
                                    <span className="h-6 leading-6 font-medium text-sm sm:text-base flex justify-center items-center">
                                        <span>Get Started</span> <ChevronRight />
                                    </span>
                                    <span className="h-6 leading-6 font-medium text-sm sm:text-base flex justify-center items-center">
                                        <span>Get Started</span> <ChevronRight />
                                    </span>
                                </div>
                            </div>
                        </button>

                    </div>
                </section>

                {/* Right Hero Image Area */}
                <section className="w-full flex justify-center items-center">
                    <img id="heroImg"
                        className="w-full h-75 sm:h-100 lg:h-125 object-cover object-center rounded-2xl shadow-md"
                        src="https://plus.unsplash.com/premium_photo-1784965917345-ecb701bec849?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Creative Agency Hero"
                    />
                </section>
            </div>
        </div>
    );
};

export default Hero;