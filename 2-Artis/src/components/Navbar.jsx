import { useState } from "react";
import { PhoneCall, ChevronDown, Menu, X } from "lucide-react";

const Navbar = () => {
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const menu = [
        { name: "Home", link: '.hero' },
        { name: "About Us", link: '.about' },
        { name: "Services", link: '.services' },
        { name: "Projects", link: '.projects' },
        { name: "Blogs", link: '.blog' },
    ];

    return (
        <header className="fixed top-0 left-0 w-full z-1 bg-white/90 backdrop-blur-md border-b border-gray-300 border-dashed py-2 px-4 lg:px-8">
            <nav className="flex items-center justify-between h-16 max-w-7xl mx-auto text-sm font-medium">
                {/* Logo Section */}
                <div id="logo" className="flex items-center font-bold text-base tracking-wider">
                    <span>ARTIS</span>
                </div>

                {/* Desktop Navigation Links */}
                <div className="hidden lg:flex items-center gap-4">
                    {menu.map((menuItem, index) => {
                        const hasItems =
                            Array.isArray(menuItem.items) && menuItem.items.length > 0;
                        const isMegaMenu =
                            hasItems && typeof menuItem.items[0] === "object";

                        return (
                            <div
                                key={index}
                                className="relative px-3 py-2 cursor-pointer group"
                                onMouseEnter={() => setActiveDropdown(index)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <div id="navMenu" className="flex items-center gap-1 hover:text-gray-900 transition-colors">
                                    <span className="relative py-1">
                                        {menuItem.name}
                                        {!hasItems && (
                                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full" />
                                        )}
                                    </span>

                                    {hasItems && (
                                        <ChevronDown
                                            size={14}
                                            className="transition-transform duration-200 group-hover:rotate-180"
                                        />
                                    )}
                                </div>

                                {/* Dropdown Render */}
                                {activeDropdown === index && hasItems && (
                                    <>
                                        {isMegaMenu ? (
                                            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-125 bg-white rounded-md shadow-lg border border-gray-200 p-6 z-50 grid grid-cols-3 gap-6">
                                                {menuItem.items.map((col, colIndex) => (
                                                    <div key={colIndex} className="flex flex-col gap-2">
                                                        <p className="text-xs font-extrabold tracking-wide text-gray-900 uppercase border-b border-gray-100 pb-1">
                                                            {col.name}
                                                        </p>
                                                        <ul className="flex flex-col gap-1 mt-1">
                                                            {col.items.map((subItem, subIndex) => (
                                                                <li key={subIndex}>
                                                                    <a
                                                                        href="#"
                                                                        className="group/sub text-xs text-gray-700 transition-colors inline-block py-1 relative"
                                                                    >
                                                                        <span>{subItem}</span>
                                                                        <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 group-hover/sub:w-full" />
                                                                    </a>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="absolute top-full left-0 mt-1 w-44 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                                                {menuItem.items.map((subItem, subIndex) => (
                                                    <a
                                                        key={subIndex}
                                                        href="#"
                                                        className="group/sub block px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                                                    >
                                                        <span className="relative inline-block">
                                                            {subItem}
                                                            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 group-hover/sub:w-full" />
                                                        </span>
                                                    </a>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Contact Button (Desktop) */}
                <div className="hidden lg:flex items-center">
                    <button id="navBtn" className="flex flex-row items-center gap-2 p-3 bg-gray-100 rounded-xl border border-gray-200/60 cursor-pointer">
                        <PhoneCall size={20} className="text-gray-800" />
                        <span className="text-gray-800">Contact Us</span>
                    </button>
                </div>

                {/* Mobile Hamburger Toggle Button */}
                <button
                    className="lg:hidden p-2 text-gray-700 hover:text-black cursor-pointer"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle Navigation Menu"
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Drawer Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-white border-t border-gray-200 px-4 pt-2 pb-6 space-y-3">
                    {menu.map((menuItem, index) => (
                        <a
                            key={index}
                            href="#"
                            className="block py-2 text-gray-800 font-medium hover:text-black border-b border-gray-100"
                        >
                            {menuItem.name}
                        </a>
                    ))}
                    <div className="pt-2">
                        <div className="flex flex-row items-center gap-2 p-3 bg-gray-100 rounded-xl border border-gray-200/60 cursor-pointer">
                            <PhoneCall size={20} className="text-gray-800" />
                            <span>Contact Us</span>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;