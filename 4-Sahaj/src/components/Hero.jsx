import {
    ArrowRight,
    Banknote,
    FileText,
    ShieldCheck,
    Smartphone,
    TrainFront,
    Zap,
} from "lucide-react";

const Hero = () => {
    return (
        <section className="relative min-h-172.5 overflow-hidden bg-linear-to-br from-sahaj-light-blue via-white to-[#fff6ed]">
            <div className="mx-auto grid max-w-315 grid-cols-1 items-center gap-10 px-7.5 pb-26.25 pt-23 lg:grid-cols-[1.03fr_0.97fr]">
                {/* Hero Copy */}
                <div>
                    <div className="inline-flex items-center gap-2.25 text-[11px] font-extrabold tracking-[0.17em] text-sahaj-blue">
                        <span className="h-1.75 w-1.75 rounded-full bg-sahaj-orange shadow-[0_0_0_5px_rgba(244,123,53,0.1)]" />
                        DIGITAL INDIA, LAST-MILE ACCESS
                    </div>

                    <h1 className="mt-4.75 mb-0 font-manrope text-[clamp(44px,5vw,70px)] font-extrabold leading-[1.05] tracking-[-0.055em] text-sahaj-navy">
                        Powering rural India,
                        <br />
                        <em className="not-italic text-sahaj-orange">
                            one service at a time.
                        </em>
                    </h1>

                    <p className="mt-5 mb-7 max-w-142.5 text-[18px] leading-[1.7] text-sahaj-muted">
                        Banking, payments, travel, learning and government
                        services — all through one trusted Sahaj network.
                    </p>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3">
                        <a
                            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-sahaj-navy px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_25px_rgba(9,44,99,0.15)] transition-all hover:-translate-y-0.5 hover:bg-sahaj-blue"
                            href="#roles"
                        >
                            Become a Sahaj Mitr
                            <ArrowRight size={18} />
                        </a>

                        <a
                            className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#cdd8e5] bg-white px-5 py-3.5 text-sm font-extrabold text-sahaj-navy transition-all hover:-translate-y-0.5 hover:border-sahaj-blue"
                            href="#services"
                        >
                            Explore services
                        </a>
                    </div>

                    {/* Trust Metrics */}
                    <div className="mt-12 flex gap-5 sm:gap-8.75">
                        <div className="flex flex-col">
                            <strong className="font-manrope text-[20px] font-extrabold text-sahaj-navy sm:text-[25px]">
                                3.3L+
                            </strong>
                            <span className="mt-0.75 text-[11px] text-[#718199]">
                                Sahaj Mitrs
                            </span>
                        </div>

                        <div className="flex flex-col">
                            <strong className="font-manrope text-[20px] font-extrabold text-sahaj-navy sm:text-[25px]">
                                4,900+
                            </strong>
                            <span className="mt-0.75 text-[11px] text-[#718199]">
                                Param Mitrs
                            </span>
                        </div>

                        <div className="flex flex-col">
                            <strong className="font-manrope text-[20px] font-extrabold text-sahaj-navy sm:text-[25px]">
                                32
                            </strong>
                            <span className="mt-0.75 text-[11px] text-[#718199]">
                                States & UTs
                            </span>
                        </div>
                    </div>
                </div>

                {/* Hero Artwork */}
                <div
                    className="relative grid min-h-87.5 place-items-center lg:min-h-117.5"
                    aria-label="Sahaj digital services illustration"
                >
                    {/* Background Orbs */}
                    <div className="absolute right-[10%] top-[9%] h-70 w-70 rounded-full bg-[#cce3ff] opacity-80 blur-[1px] sm:h-90 sm:w-90" />

                    <div className="absolute bottom-[5%] left-[6%] h-37.5 w-37.5 rounded-full bg-[#ffe1ca] opacity-90 blur-[1px] sm:h-47.5 sm:w-37.5" />

                    {/* Main Card */}
                    <div className="relative z-10 h-55 w-[85%] max-w-102.5 rotate-[-5deg] rounded-[26px] bg-linear-to-br from-[#0c4a99] to-sahaj-navy p-6.25 text-white shadow-[0_35px_70px_rgba(9,44,99,0.25)] sm:h-66.25">
                        {/* Card Top */}
                        <div className="flex items-center gap-2.5 text-[10px] font-extrabold tracking-[0.15em]">
                            <span className="grid h-7.75 w-7.75 place-items-center rounded-[9px] border border-white/15 bg-white/10 font-manrope text-[18px] font-extrabold">
                                S
                            </span>

                            <span>SAHAJ RETAIL</span>

                            <span className="ml-auto h-2 w-2 rounded-full bg-[#6ce3a2]" />
                        </div>

                        {/* Card Content */}
                        <div className="mt-8.75 sm:mt-11.25">
                            <div className="text-[11px] text-[#b9d0ee]">
                                Your rural digital partner
                            </div>

                            <div className="mt-1.75 font-manrope text-[21px] font-bold sm:text-[27px]">
                                One portal.{" "}
                                <span className="text-[#8fc1ff]">
                                    Many possibilities.
                                </span>
                            </div>
                        </div>

                        {/* Card Icons */}
                        <div className="absolute bottom-6 left-6.25 flex gap-2.5">
                            <span className="grid h-10.5 w-10.5 place-items-center rounded-xl border border-white/15 bg-white/10">
                                <Banknote size={19} />
                            </span>

                            <span className="grid h-10.5 w-10.5 place-items-center rounded-xl border border-white/15 bg-white/10">
                                <Smartphone size={19} />
                            </span>

                            <span className="grid h-10.5 w-10.5 place-items-center rounded-xl border border-white/15 bg-white/10">
                                <TrainFront size={19} />
                            </span>

                            <span className="grid h-10.5 w-10.5 place-items-center rounded-xl border border-white/15 bg-white/10">
                                <FileText size={19} />
                            </span>
                        </div>
                    </div>

                    {/* Trusted Network */}
                    <div className="absolute -right-1.25 top-[16%] z-20 flex items-center gap-2.5 rounded-[15px] border border-[#e4eaf2] bg-white px-3.75 py-3.25 shadow-[0_18px_40px_rgba(18,52,90,0.09)] sm:right-[2%]">
                        <ShieldCheck className="h-8.75 w-8.75 rounded-[10px] bg-sahaj-sky p-2 text-sahaj-blue" />

                        <div>
                            <strong className="block text-xs text-sahaj-ink">
                                Trusted network
                            </strong>

                            <small className="mt-0.75 block text-xs text-[#77879c]">
                                Secure digital access
                            </small>
                        </div>
                    </div>

                    {/* Earn With Sahaj */}
                    <div className="absolute bottom-[15%] -left-2 z-20 flex items-center gap-2.5 rounded-[15px] border border-[#e4eaf2] bg-white px-3.75 py-3.75 shadow-[0_18px_40px_rgba(18,52,90,0.09)] sm:left-0">
                        <Zap className="h-8.75 w-8.75 rounded-[10px] bg-sahaj-sky p-2 text-sahaj-blue" />

                        <div>
                            <strong className="block text-xs text-sahaj-ink">
                                Earn with Sahaj
                            </strong>

                            <small className="mt-0.75 block text-[10px] text-[#77879c]">
                                Build your local business
                            </small>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Wave */}
            <div className="absolute -bottom-px left-[-3%] h-14.5 w-[106%] rounded-[50%_50%_0_0/100%_100%_0_0] bg-sahaj-surface" />
        </section>
    );
};

export default Hero;
