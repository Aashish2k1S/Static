import {
    ArrowRight,
    CreditCard,
    Plane,
    ShieldCheck,
    Smartphone,
    Wallet,
    Zap,
} from "lucide-react";

const AppPromo = () => {
    return (
        <section className="relative overflow-hidden bg-sahaj-navy px-7.5 py-22.5 lg:py-27.5">
            {/* Background glow */}
            <div className="pointer-events-none absolute -right-30 -top-30 h-100 w-100 rounded-full bg-sahaj-blue/30 blur-[80px]" />

            <div className="pointer-events-none absolute -bottom-45 left-[10%] h-100 w-100 rounded-full bg-sahaj-orange/10 blur-[100px]" />

            <div className="relative mx-auto grid max-w-275 items-center gap-17.5 lg:grid-cols-[0.8fr_1.2fr]">
                {/* Phone Mockup */}
                <div className="relative flex justify-center">
                    {/* Phone shadow/glow */}
                    <div className="absolute top-[15%] h-75 w-50 rounded-full bg-sahaj-blue/30 blur-[70px]" />

                    <div className="relative h-125 w-62.5 rotate-[-5deg] rounded-[36px] border-[7px] border-[#182f55] bg-[#071d40] p-2.25 shadow-[0_35px_80px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:rotate-0">
                        {/* Notch */}
                        <div className="absolute left-1/2 top-2.25 z-20 h-5.25 w-21.25 -translate-x-1/2 rounded-full bg-[#071d40]" />

                        <div className="relative h-full overflow-hidden rounded-[27px] bg-[#f5f8fc]">
                            {/* Screen Header */}
                            <div className="bg-linear-to-br from-sahaj-blue to-sahaj-navy px-5 pb-6.25 pt-7.5 text-white">
                                <div className="font-manrope text-[21px] font-extrabold tracking-[-0.04em]">
                                    bolo
                                    <span className="text-[#ff9b64]">bolo</span>
                                </div>

                                <div className="mt-5.5 text-[11px] text-white/70">
                                    Hello, Sahaj Mitr 👋
                                </div>

                                <div className="mt-1 font-manrope text-[16px] font-bold">
                                    Welcome back
                                </div>

                                {/* Balance */}
                                <div className="mt-4.5 rounded-[15px] border border-white/10 bg-white/10 p-3.5 backdrop-blur-md">
                                    <small className="block text-[9px] text-white/65">
                                        Today's business
                                    </small>

                                    <strong className="mt-1 block font-manrope text-[23px] font-extrabold">
                                        ₹ 2,840
                                    </strong>
                                </div>
                            </div>

                            {/* Phone Actions */}
                            <div className="px-3.75 pt-4.5">
                                <div className="grid grid-cols-3 gap-2.5">
                                    <span className="grid h-14.5 place-items-center rounded-[14px] bg-white text-sahaj-blue shadow-[0_5px_15px_rgba(20,52,90,0.06)]">
                                        <Wallet size={20} />
                                    </span>

                                    <span className="grid h-14.5 place-items-center rounded-[14px] bg-white text-sahaj-blue shadow-[0_5px_15px_rgba(20,52,90,0.06)]">
                                        <CreditCard size={20} />
                                    </span>

                                    <span className="grid h-14.5 place-items-center rounded-[14px] bg-white text-sahaj-blue shadow-[0_5px_15px_rgba(20,52,90,0.06)]">
                                        <Plane size={20} />
                                    </span>
                                </div>

                                {/* Decorative content */}
                                <div className="mt-5 rounded-[15px] bg-white p-3.75 shadow-[0_5px_15px_rgba(20,52,90,0.05)]">
                                    <div className="h-2 w-[55%] rounded-full bg-[#e5ebf3]" />
                                    <div className="mt-2.5 h-2 w-[80%] rounded-full bg-[#edf1f6]" />
                                    <div className="mt-2.5 h-2 w-[65%] rounded-full bg-[#edf1f6]" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Promo Copy */}
                <div className="max-w-142.5">
                    <span className="font-manrope text-[11px] font-extrabold tracking-[0.17em] text-[#8fc1ff]">
                        MEET BOLOBOLO
                    </span>

                    <h2 className="mt-3 font-manrope text-[clamp(36px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.045em] text-white">
                        Your business,
                        <br />
                        in your pocket.
                    </h2>

                    <p className="mt-5 max-w-135 text-[16px] leading-[1.75] text-[#b9cbe2]">
                        The BoloBolo app brings Sahaj services, earning
                        opportunities and everyday digital utilities closer to
                        every Sahaj Mitr.
                    </p>

                    {/* Promo Points */}
                    <div className="mt-7.5 flex flex-col gap-3">
                        <span className="flex items-center gap-2.5 text-sm font-semibold text-white">
                            <ShieldCheck size={19} className="text-[#8fc1ff]" />
                            Secure & reliable
                        </span>

                        <span className="flex items-center gap-2.5 text-sm font-semibold text-white">
                            <Smartphone size={19} className="text-[#8fc1ff]" />
                            Built for Sahaj Mitrs
                        </span>

                        <span className="flex items-center gap-2.5 text-sm font-semibold text-white">
                            <Zap size={19} className="text-[#ff9b64]" />
                            Fast service access
                        </span>
                    </div>

                    {/* CTA */}
                    <a
                        className="mt-7.5 inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-sahaj-navy shadow-[0_12px_30px_rgba(0,0,0,0.15)] transition-all hover:-translate-y-0.5 hover:bg-sahaj-sky"
                        href="#contact"
                    >
                        Download BoloBolo
                        <ArrowRight size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default AppPromo;
