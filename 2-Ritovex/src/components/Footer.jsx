import { Layers } from 'lucide-react';
import React from 'react';

const Footer = () => {
    return (
        <footer className="w-full bg-[#111111] text-white border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">

                {/* Credits Section */}
                <div className="text-sm font-medium text-gray-200 text-center md:text-left">
                    Designed by{' '}
                    <a
                        href="#"
                        className="underline underline-offset-4 decoration-gray-400 hover:text-white hover:decoration-white transition-colors"
                    >
                        Ritovex
                    </a>{' '}
                    Powered by{' '}
                    <a
                        href="#"
                        className="underline underline-offset-4 decoration-gray-400 hover:text-white hover:decoration-white transition-colors"
                    >
                        Webflow
                    </a>
                </div>

                {/* Social Links Section */}
                <div className="flex items-center gap-4 flex-wrap justify-center">
                    <span className="text-sm font-bold text-white mr-1">Follow Us</span>

                    <div className="flex items-center gap-3 text-gray-200">
                        {/* Facebook */}
                        <a href="#" className="hover:text-white transition-colors p-1" aria-label="Facebook">
                            <Layers className="w-4 h-4" />
                        </a>

                        {/* Instagram */}
                        <a href="#" className="hover:text-white transition-colors p-1" aria-label="Instagram">
                            <Layers className="w-4 h-4" />
                        </a>

                        {/* Twitter / X */}
                        <a href="#" className="hover:text-white transition-colors p-1" aria-label="X (Twitter)">
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                        </a>

                        {/* LinkedIn */}
                        <a href="#" className="hover:text-white transition-colors p-1" aria-label="LinkedIn">
                            <Layers className="w-4 h-4" />
                        </a>

                        {/* Pinterest / Dribbble */}
                        <a href="#" className="hover:text-white transition-colors p-1" aria-label="Dribbble">
                            <Layers className="w-4 h-4" />
                        </a>

                        {/* TikTok */}
                        <a href="#" className="hover:text-white transition-colors p-1" aria-label="TikTok">
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.33 22a6.34 6.34 0 0 0 6.34-6.32V9a8.16 8.16 0 0 0 4.92 1.62V7.18a4.85 4.85 0 0 1-1-.49z" />
                            </svg>
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;