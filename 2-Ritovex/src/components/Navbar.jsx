import { useState } from "react";
import { PhoneCall, ChevronDown } from "lucide-react";

const Navbar = () => {
    const [activeDropdown, setActiveDropdown] = useState(null);

    const menu = [
        { name: "Home" },
        { name: "About Us" },
        {
            name: "Company",
            items: ["About Us", "Teams", "Portfolio", "Blogs", "Contact Us"],
        },
        { name: "Services" },
        { name: "Projects" },
        {
            name: "Pages",
            items: [
                {
                    name: "MENU",
                    items: [
                        "About Us",
                        "Teams",
                        "Portfolio",
                        "Blogs",
                        "Contact Us",
                    ],
                },
                {
                    name: "PAGES",
                    items: [
                        "About Us",
                        "Teams",
                        "Portfolio",
                        "Blogs",
                        "Contact Us",
                    ],
                },
                {
                    name: "UTILITY PAGES",
                    items: [
                        "About Us",
                        "Teams",
                        "Portfolio",
                        "Blogs",
                        "Contact Us",
                    ],
                },
            ],
        },
    ];

    return (
        <div className="px-2 md:px-4 border-b border-gray-400 border-dashed">
            <nav className="grid grid-cols-12 gap-2 text-sm font-medium">
                {/* Logo Section */}
                <div className="col-span-2 py-4 flex justify-start items-center">
                    <img
                        className="h-6 cursor-pointer"
                        src="https://cdn.prod.website-files.com/6877e02f5387b6bdd6d338ec/6877fc04a8637ed3fa554e53_Ritovex%20Logo.svg"
                        alt="Ritovex Logo"
                    />
                </div>

                {/* Navigation Links */}
                <div className="col-span-7 py-4 flex border-l border-r border-gray-400 border-dashed justify-center items-center gap-2">
                    {menu.map((menuItem, index) => {
                        const hasItems =
                            Array.isArray(menuItem.items) &&
                            menuItem.items.length > 0;
                        const isMegaMenu =
                            hasItems && typeof menuItem.items[0] === "object";

                        return (
                            <div
                                key={index}
                                className="relative px-3 py-2 cursor-pointer group"
                                onMouseEnter={() => setActiveDropdown(index)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                {/* Main Top-Level Link */}
                                <div className="flex items-center gap-1 hover:text-gray-900 transition-colors">
                                    <span className="relative py-1">
                                        {menuItem.name}
                                        {/* Top-Level Animated Underline */}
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
                                        {/* Mega Menu (For 'Pages') */}
                                        {isMegaMenu ? (
                                            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-125 bg-white rounded-md shadow-lg border border-gray-200 p-6 z-2 grid grid-cols-3 gap-6">
                                                {menuItem.items.map(
                                                    (col, colIndex) => (
                                                        <div
                                                            key={colIndex}
                                                            className="flex flex-col gap-2"
                                                        >
                                                            <p className="text-xs font-extrabold tracking-wide text-gray-900 uppercase border-b border-gray-100 pb-1">
                                                                {col.name}
                                                            </p>
                                                            <ul className="flex flex-col gap-1 mt-1">
                                                                {col.items.map(
                                                                    (
                                                                        subItem,
                                                                        subIndex,
                                                                    ) => (
                                                                        <li
                                                                            key={
                                                                                subIndex
                                                                            }
                                                                        >
                                                                            <a
                                                                                href="#"
                                                                                className="group/sub text-xs text-gray-700 transition-colors inline-block py-1 relative"
                                                                            >
                                                                                <span>
                                                                                    {
                                                                                        subItem
                                                                                    }
                                                                                </span>
                                                                                {/* Submenu Item Animated Underline */}
                                                                                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 group-hover/sub:w-full" />
                                                                            </a>
                                                                        </li>
                                                                    ),
                                                                )}
                                                            </ul>
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        ) : (
                                            /* Standard Dropdown (For 'Company') */
                                            <div className="absolute top-full left-0 mt-1 w-44 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-2">
                                                {menuItem.items.map(
                                                    (subItem, subIndex) => (
                                                        <a
                                                            key={subIndex}
                                                            href="#"
                                                            className="group/sub block px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                                                        >
                                                            <span className="relative inline-block">
                                                                {subItem}
                                                                {/* Submenu Item Animated Underline */}
                                                                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 group-hover/sub:w-full" />
                                                            </span>
                                                        </a>
                                                    ),
                                                )}
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Cart & Contact Section */}
                <div className="col-span-3 py-4 flex justify-start items-center gap-2">
                    <div className="cursor-pointer hover:opacity-80 transition-opacity">
                        Cart (<span className="text-gray-500">0</span>)
                    </div>

                    <div className="flex items-center gap-3 cursor-pointer group">
                        <div className="p-2 bg-gray-100 group-hover:bg-gray-200 rounded transition-colors">
                            <PhoneCall strokeWidth={1.8} size={16} />
                        </div>
                        <div>
                            <p className="-mb-0.5 text-xs font-bold text-gray-900">
                                Call Any Time
                            </p>
                            <p className="font-semibold text-s text-gray-900">
                                (+91) 87772 39476
                            </p>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
