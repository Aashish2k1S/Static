const Footer = () => {
    return (
        <footer className="bg-[#061d40] px-7.5 pb-5 pt-13.75 text-[#b9cbe0] md:px-[5vw]">
            <div className="mx-auto grid max-w-300 grid-cols-2 gap-7.5 pb-12.5 md:grid-cols-[1.5fr_1fr_1fr] md:gap-7.5 lg:grid-cols-[2fr_1fr_1fr_1.2fr] lg:gap-12.5">
                {/* Brand */}
                <div className="col-span-2 md:col-span-1">
                    <div className="flex items-center gap-2.5 font-manrope text-[17px] font-extrabold tracking-[0.02em] text-white">
                        <span className="grid h-9.5 w-9.5 shrink-0 place-items-center rounded-[11px] bg-white/10 font-manrope text-[22px] font-extrabold text-white">
                            S
                        </span>

                        <span className="flex flex-col leading-none">
                            SAHAJ
                            <span className="mt-1 text-[9px] tracking-[0.24em] text-[#68809e]">
                                RETAIL
                            </span>
                        </span>
                    </div>

                    <p className="mt-5 max-w-77.5 text-xs leading-[1.6] text-[#aabed7]">
                        Transforming rural India through digital access,
                        financial inclusion and entrepreneurship.
                    </p>
                </div>

                {/* Explore */}
                <div>
                    <h4 className="mb-4.5 mt-0.75 text-xs font-bold text-white">
                        Explore
                    </h4>

                    <a
                        href="#services"
                        className="my-2.75 block text-xs text-[#aabed7] transition-colors hover:text-white"
                    >
                        Services
                    </a>

                    <a
                        href="#partner"
                        className="my-2.75 block text-xs text-[#aabed7] transition-colors hover:text-white"
                    >
                        Why Sahaj
                    </a>

                    <a
                        href="#roles"
                        className="my-2.75 block text-xs text-[#aabed7] transition-colors hover:text-white"
                    >
                        Join Us
                    </a>
                </div>

                {/* Support */}
                <div>
                    <h4 className="mb-4.5 mt-0.75 text-xs font-bold text-white">
                        Support
                    </h4>

                    <a
                        href="#contact"
                        className="my-2.75 block text-xs text-[#aabed7] transition-colors hover:text-white"
                    >
                        Contact
                    </a>

                    <a
                        href="#contact"
                        className="my-2.75 block text-xs text-[#aabed7] transition-colors hover:text-white"
                    >
                        FAQs
                    </a>

                    <a
                        href="#contact"
                        className="my-2.75 block text-xs text-[#aabed7] transition-colors hover:text-white"
                    >
                        Privacy Policy
                    </a>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="mb-4.5 mt-0.75 text-xs font-bold text-white">
                        Get in touch
                    </h4>

                    <a
                        href="tel:+918388088088"
                        className="my-2.75 block text-xs text-[#aabed7] transition-colors hover:text-white"
                    >
                        +91 8388 088 088
                    </a>

                    <a
                        href="mailto:support@sahaj.co.in"
                        className="my-2.75 block wrap-break-word text-xs text-[#aabed7] transition-colors hover:text-white"
                    >
                        support@sahaj.co.in
                    </a>
                </div>
            </div>

            {/* Footer bottom */}
            <div className="mx-auto flex max-w-300 flex-col gap-2 border-t border-white/10 pt-4.5 text-[10px] text-[#7f95b0] md:flex-row md:items-center md:justify-between">
                <span>
                    © {new Date().getFullYear()} Sahaj Retail. All rights
                    reserved.
                </span>

                <span>Made for India's rural digital future.</span>
            </div>
        </footer>
    );
};

export default Footer;
