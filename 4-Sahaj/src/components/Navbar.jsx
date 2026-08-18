import { useState } from "react";
import { Menu, ArrowRight, X } from "lucide-react";
import { Navigate } from "react-router";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    let onMenu = () => setMenuOpen(true);
    let loginClick = () => {
        Navigate("/login");
        setMenuOpen(false);
    };

    return (
        <>
            <header className="sticky top-0 z-50 flex h-19.5 items-center justify-between border-b border-sahaj-navy/10 bg-white/90 px-[clamp(22px,5vw,78px)] backdrop-blur-xl">
                <a
                    className="flex items-center gap-2.5 font-manrope text-[17px] font-extrabold tracking-[0.02em] text-sahaj-navy"
                    href="#"
                >
                    <span className="grid h-9.5 w-9.5 place-items-center rounded-[11px] bg-sahaj-navy font-manrope text-[22px] font-extrabold text-white shadow-[0_7px_18px_rgba(9,44,99,0.15)]">
                        S
                    </span>

                    <span className="flex flex-col leading-none">
                        SAHAJ
                        <span className="mt-1 text-[9px] tracking-[0.24em] text-[#68809e]">
                            RETAIL
                        </span>
                    </span>
                </a>

                <nav className="hidden items-center gap-8.5 text-sm font-semibold text-[#53637a] lg:flex">
                    <a
                        href="#services"
                        className="transition-colors hover:text-sahaj-blue"
                    >
                        Services
                    </a>

                    <a
                        href="#partner"
                        className="transition-colors hover:text-sahaj-blue"
                    >
                        Why Sahaj
                    </a>

                    <a
                        href="#roles"
                        className="transition-colors hover:text-sahaj-blue"
                    >
                        Join Us
                    </a>

                    <a
                        href="#contact"
                        className="transition-colors hover:text-sahaj-blue"
                    >
                        Contact
                    </a>
                </nav>

                <div className="hidden items-center gap-5.5 text-sm font-bold lg:flex">
                    <a
                        className="text-sahaj-navy transition-colors hover:text-sahaj-blue"
                        href="/login"
                    >
                        Login
                    </a>

                    <a
                        className="flex items-center gap-2 rounded-[11px] bg-sahaj-navy px-4.25 py-3 text-white transition-all hover:bg-sahaj-blue hover:shadow-lg"
                        href="#roles"
                    >
                        Become a Sahaj Mitra
                        <ArrowRight size={16} />
                    </a>
                </div>

                <button
                    className="block border-0 bg-transparent text-sahaj-navy lg:hidden"
                    onClick={onMenu}
                    aria-label="Open menu"
                >
                    <Menu />
                </button>
            </header>

            {menuOpen && (
                <div className="fixed inset-0 z-100 flex flex-col gap-6 bg-white px-7.5 pb-10 pt-20">
                    <button
                        className="absolute right-6.25 top-6.25 grid h-10.5 w-10.5 place-items-center rounded-xl border-0 bg-[#eef4fb] text-sahaj-navy"
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close menu"
                    >
                        <X />
                    </button>

                    <a
                        className="font-manrope text-[25px] font-extrabold text-sahaj-navy"
                        href="#services"
                        onClick={() => setMenuOpen(false)}
                    >
                        Services
                    </a>

                    <a
                        className="font-manrope text-[25px] font-extrabold text-sahaj-navy"
                        href="#partner"
                        onClick={() => setMenuOpen(false)}
                    >
                        Why Sahaj
                    </a>

                    <a
                        className="font-manrope text-[25px] font-extrabold text-sahaj-navy"
                        href="#roles"
                        onClick={() => setMenuOpen(false)}
                    >
                        Join Us
                    </a>

                    <a
                        className="font-manrope text-[25px] font-extrabold text-sahaj-navy"
                        href="#contact"
                        onClick={() => setMenuOpen(false)}
                    >
                        Contact
                    </a>

                    <button
                        className="mt-3.75 flex items-center justify-center gap-2 rounded-xl border-0 bg-sahaj-navy px-3.75 py-3.75 font-bold text-white"
                        onClick={loginClick}
                    >
                        <span>Login to Sahaj</span> <ArrowRight size={17} />
                    </button>
                </div>
            )}
        </>
    );
}
