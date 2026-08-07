import { Layers, Calendar } from 'lucide-react';



const Blogs = () => {

    const articles = [
        {
            id: 1,
            title: 'Simple Tips for Better Website Design',
            description: "Learn easy ways to improve your website's look and feel. easy step for you",
            category: 'Design',
            date: 'July 31, 2025',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
        },
        {
            id: 2,
            title: 'How to Speed Up Your Website Fast loading',
            description: 'Quick fixes to make your site load faster. How great user experience boosts your business',
            category: 'Design',
            date: 'July 31, 2025',
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
        },
        {
            id: 3,
            title: 'Best Tools for App Development Today world',
            description: 'Keep your site safe with simple security tips best tools to build apps easily and quickly',
            category: 'Design',
            date: 'July 31, 2025',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
        },
    ];

    return (
        <section
            className="w-full bg-white flex items-center justify-center"
            style={{
                minHeight: 'clamp(500px, 85vh, 950px)',
                paddingTop: 'clamp(2rem, 5vw, 5rem)',
                paddingBottom: 'clamp(2rem, 5vw, 5rem)',
                paddingLeft: 'clamp(1rem, 4vw, 4rem)',
                paddingRight: 'clamp(1rem, 4vw, 4rem)',
            }}
        >
            <div className="max-w-6xl w-full">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="flex flex-col items-start space-y-3">
                        {/* Subtitle Badge */}
                        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
                            <Layers className="w-3.5 h-3.5 text-gray-700" />
                            <span>Our Blogs</span>
                        </div>

                        {/* Main Title (Fixed typo from design: 'Recants' -> 'Recent') */}
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                            Read Our Recent Articles
                        </h2>
                    </div>

                    {/* CTA Button */}
                    <button className="relative px-6 py-3 bg-black text-white rounded-lg group cursor-pointer overflow-hidden shadow-sm hover:bg-gray-900 transition-colors">
                        <div className="h-6 overflow-hidden">
                            <div className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
                                <span className="block h-6 leading-6 font-medium text-sm sm:text-base">
                                    Browse All Articles
                                </span>
                                <span className="block h-6 leading-6 font-medium text-sm sm:text-base">
                                    Browse All Articles
                                </span>
                            </div>
                        </div>
                    </button>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articles.map((article) => (
                        <div
                            key={article.id}
                            className="flex flex-col group cursor-pointer"
                        >
                            {/* Card Image */}
                            <div className="overflow-hidden rounded-2xl mb-4 h-60 w-full bg-gray-100">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                                />
                            </div>

                            {/* Content Container */}
                            <div className="bg-[#F8F8FA] rounded-2xl p-6 flex flex-col grow justify-between border border-gray-100">
                                <div>
                                    {/* Category & Date Row */}
                                    <div className="flex items-center gap-3 mb-4 text-xs font-medium text-gray-500">
                                        <span className="bg-white border border-gray-200 text-gray-800 px-3 py-1 rounded-md">
                                            {article.category}
                                        </span>
                                        <div className="flex items-center gap-1 text-gray-400">
                                            <Calendar className="w-3.5 h-3.5" />
                                            <span>{article.date}</span>
                                        </div>
                                    </div>

                                    {/* Dashed Separator */}
                                    <div className="w-full border-b border-dashed border-gray-400 mb-4"></div>

                                    {/* Title */}
                                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#d1684c] transition-colors mb-2 leading-snug">
                                        {article.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        {article.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Blogs;