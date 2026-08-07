import React from 'react';
import { Compass, Search, PenTool, Rocket } from 'lucide-react';


const Process = () => {

    const steps = [
        {
            number: '01',
            title: 'Discovery & Strategy',
            description: 'We start by understanding your vision, goals, and target audience to build a solid blueprint.',
            icon: Search,
        },
        {
            number: '02',
            title: 'Design & Development',
            description: 'Crafting intuitive designs and transforming them into scalable, high-performance code.',
            icon: PenTool,
        },
        {
            number: '03',
            title: 'Testing & Launch',
            description: 'Thorough quality assurance followed by a smooth deployment and post-launch support.',
            icon: Rocket,
        },
    ];

    return (
        <section className="w-full bg-[#F8F8FA] py-16 px-6 md:px-12 lg:px-24 flex items-center justify-center">
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                {/* Left Side: Header & CTA */}
                <div className="h-full flex flex-col items-start space-y-6">
                    {/* Subtitle Badge */}
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        <Compass className="w-4 h-4 text-gray-600" />
                        <span>Working Process</span>
                    </div>

                    {/* Heading */}
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                        Explore Our 3 Step <br className="hidden sm:inline" />
                        Working Process
                    </h2>

                    {/* CTA Button */}
                    <button className="relative px-6 py-3 bg-black text-white rounded-lg group cursor-pointer overflow-hidden shadow-sm hover:bg-gray-900 transition-colors">
                        <div className="h-6 overflow-hidden">
                            <div className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
                                <span className="block h-6 leading-6 font-medium text-sm sm:text-base">
                                    Start Projects
                                </span>
                                <span className="block h-6 leading-6 font-medium text-sm sm:text-base">
                                    Start Projects
                                </span>
                            </div>
                        </div>
                    </button>
                </div>

                {/* Right Side: Step Cards */}
                <div className="flex flex-col gap-6">
                    {steps.map((step) => {
                        const IconComponent = step.icon;
                        return (
                            <div
                                key={step.number}
                                className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden"
                            >
                                {/* Top Section: Icon & Step Number */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-gray-50 rounded-xl text-gray-700">
                                        <IconComponent className="w-6 h-6" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-300 tracking-tight">
                                        {step.number}
                                    </span>
                                </div>

                                {/* Content */}
                                <div>
                                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default Process;