import { Play } from 'lucide-react'
import React from 'react'

const Section1 = () => {
    return (
        <div className='h-[80vh] grid grid-cols-2'>
            <section className="bg-gray-100 py-10 pl-25">
                <div className="container mx-auto flex flex-col items-start justify-end h-full px-4">
                    <p className='px-2 py-1 text-[15px] bg-gray-200 rounded'>
                        Creative Ideas That Inspire Growth
                    </p>
                    <h1 className="pt-15 text-6xl font-bold leading-14 tracking-tight">World's Best Creative Agency Team</h1>
                    <p className="text-gray-600 text-lg pt-10">
                        World’s best creative agency team – crafting legendary brands  through bold ideas, strategic genius, and flawless execution that  dominates the global stage.
                    </p>
                    <div className="pt-10 flex gap-6">
                        <button className="relative px-6 py-2 bg-black text-white rounded-lg group cursor-pointer">
                            {/* Mask container: Fixed height (h-5) + clips overflow */}
                            <div className="h-10 overflow-hidden">
                                {/* Inner sliding stack: Moves up by 50% (-translate-y-1/2) on hover */}
                                <div className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
                                    {/* State 1: Visible initially */}
                                    <span className="block h-10 leading-5 font-medium">
                                        Get Started
                                    </span>
                                    {/* State 2: Hidden initially, rolls in on hover */}
                                    <span className="block h-10 leading-5 font-medium">
                                        Get Started
                                    </span>
                                </div>
                            </div>
                        </button>
                        <button className="px-6 py-3 text-black flex flex-row items-center gap-2 cursor-pointer">
                            <div className='rounded-full border border-gray-700 p-3'>
                                <Play size={20} fill='#000000' strokeWidth={0}/>
                            </div>

                            <span className='font-medium'>Watch Demo</span>
                        </button>
                    </div>
                </div>
            </section >
            <section className="bg-black py-10 pr-25">

            </section>
        </div >
    )
}

export default Section1