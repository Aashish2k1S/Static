import { BriefcaseBusiness, Folder, Trophy, UsersRound, PhoneCall, Info } from "lucide-react";
import Card from "../utils/Card";


const About = () => {
    const aboutCard = [
        {
            icon: <Folder className="w-7 h-7 text-gray-800 stroke-[1.5]" />,
            title: "200+",
            description: "We deliver great work always",
        },
        {
            icon: <BriefcaseBusiness className="w-7 h-7 text-gray-800 stroke-[1.5]" />,
            title: "10+",
            description: "Experience you can count on",
        },
        {
            icon: <Trophy className="w-7 h-7 text-gray-800 stroke-[1.5]" />,
            title: "20+",
            description: "Award-Winning Work, Trusted Results",
        },
        {
            icon: <UsersRound className="w-7 h-7 text-gray-800 stroke-[1.5]" />,
            title: "5K+",
            description: "We have happy Clients worldwide",
        },
    ];


    return (
        <section className="about max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Header Section */}
            <div className="flex flex-col justify-center items-center gap-4 text-center mb-12 max-w-2xl mx-auto">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-gray-100 text-gray-800 rounded-full border border-gray-200">
                    <Info size={14} /> About Us
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
                    Who We Are. Learn About us
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    We are a dynamic team of innovators, storytellers, and visionaries dedicated to transforming ideas into extraordinary experiences.
                </p>
            </div>

            {/* Main Grid Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                {/* Left Section: Hero Image */}
                <div className="w-full flex justify-center items-center">
                    <img
                        className="w-full h-87.5 sm:h-112.5 lg:h-125 object-cover object-center rounded-3xl lg:rounded-tl-[80px] lg:rounded-br-[80px] shadow-lg"
                        src="https://plus.unsplash.com/premium_photo-1784965917345-ecb701bec849?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Creative Agency Team"
                    />
                </div>

                {/* Right Section: Cards Grid */}
                <div className="flex flex-col gap-8">
                    <div id='allCard' className="bg-gray-50/90 p-6 sm:p-8 rounded-3xl border border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-6 shadow-sm">
                        {aboutCard.map((card, index) => (
                            <Card
                                key={index}
                                icon={card.icon}
                                title={card.title}
                                description={card.description}
                            />
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-6 pt-2">
                        <button className="relative px-6 py-3.5 bg-black text-white rounded-xl group cursor-pointer overflow-hidden shadow-sm hover:bg-gray-900 transition-colors">
                            <div className="h-6 overflow-hidden">
                                <div className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
                                    <span className="block h-6 leading-6 font-medium text-sm">
                                        More About Us
                                    </span>
                                    <span className="block h-6 leading-6 font-medium text-sm">
                                        More About Us
                                    </span>
                                </div>
                            </div>
                        </button>

                        <div className="flex flex-row items-center gap-2 p-3 bg-gray-100 rounded-xl border border-gray-200/60 cursor-pointer">
                            <PhoneCall size={20} className="text-gray-800" />
                            <span>Contact Us</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;