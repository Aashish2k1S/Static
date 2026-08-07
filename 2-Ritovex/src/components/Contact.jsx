import React from 'react';

const Contact = () => {
    return (
        <section>
            {/* Outer Banner Card */}
            <div className="w-full  p-8 sm:p-12 md:p-16 lg:p-20 text-center relative overflow-hidden flex flex-col items-center justify-center shadow-2xl bg-zinc-950">

                {/* Horizontal Metallic Line Texture */}
                <div
                    className="absolute inset-0 opacity-30 pointer-events-none"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, #52525b 0px, #52525b 1px, transparent 1px, transparent 12px)',
                    }}
                />

                {/* Side Lighting Gradients */}
                <div className="absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-zinc-950 via-zinc-900/80 to-transparent pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-1/3 bg-linear-to-l from-zinc-950 via-zinc-900/80 to-transparent pointer-events-none" />

                {/* Center Radial Glow */}
                <div
                    className="absolute inset-0 opacity-60 pointer-events-none"
                    style={{
                        background: 'radial-gradient(circle at center, rgba(63, 63, 70, 0.5) 0%, rgba(9, 9, 11, 0.95) 70%)',
                    }}
                />

                {/* Content Container */}
                <div className="relative z-10 flex flex-col items-center space-y-4 sm:space-y-6 max-w-3xl">
                    {/* Subtitle */}
                    <p className="text-xs sm:text-sm font-semibold tracking-wide text-gray-300 uppercase sm:normal-case">
                        Have a project in mind? Just let us know!
                    </p>

                    {/* Main Heading */}
                    <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none drop-shadow-md">
                        Let’s Start Talk
                    </h2>

                    {/* CTA Button with Working Vertical Text Roll */}
                    <div className="pt-2 sm:pt-4">
                        <button className="group relative bg-white hover:bg-gray-100 text-black font-semibold px-6 sm:px-8 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 cursor-pointer overflow-hidden">
                            <div className="h-6 overflow-hidden">
                                <div className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
                                    <span className="flex items-center justify-center h-6 leading-none font-medium text-xs sm:text-sm">
                                        Connect With Us
                                    </span>
                                    <span className="flex items-center justify-center h-6 leading-none font-medium text-xs sm:text-sm">
                                        Connect With Us
                                    </span>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Contact;