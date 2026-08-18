import { ArrowRight, Landmark, MessageCircle, UserRound } from "lucide-react";

const Roles = () => {
    return (
        <section
            className="relative overflow-hidden bg-sahaj-navy px-7.5 py-22.5 lg:py-27.5"
            id="roles"
        >
            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-45 top-[15%] h-100 w-100 rounded-full bg-sahaj-blue/20 blur-[100px]" />

            <div className="pointer-events-none absolute -right-45 bottom-[5%] h-100 w-100 rounded-full bg-sahaj-orange/10 blur-[100px]" />

            {/* Heading */}
            <div className="relative mx-auto max-w-195 text-center">
                <span className="font-manrope text-[11px] font-extrabold tracking-[0.17em] text-sahaj-dark-accent">
                    GROW WITH US
                </span>

                <h2 className="mt-3 font-manrope text-[clamp(36px,4.5vw,52px)] font-extrabold leading-[1.08] tracking-[-0.045em] text-white">
                    Choose your role.
                    <br />
                    <em className="not-italic text-sahaj-orange">
                        Build your opportunity.
                    </em>
                </h2>

                <p className="mx-auto mt-5 max-w-142.5 text-[16px] leading-[1.7] text-sahaj-dark-muted">
                    From your first retail outlet to leading a network, there is
                    a path to grow with Sahaj.
                </p>
            </div>

            {/* Role Cards */}
            <div className="relative mx-auto mt-12.5 grid max-w-295 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                    [
                        "Sahaj Mitr",
                        "Retailer",
                        "Serve your village with essential digital and financial services.",
                        UserRound,
                    ],
                    [
                        "Param Mitr",
                        "Distributor",
                        "Guide and grow a group of Sahaj Mitrs in your region.",
                        MessageCircle,
                    ],
                    [
                        "Super Param Mitr",
                        "Super Distributor",
                        "Build a wider business network across rural India.",
                        Landmark,
                    ],
                ].map(([name, label, text, Icon], i) => (
                    <article
                        className="group relative flex min-h-87.5 flex-col overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.07] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_25px_60px_rgba(0,0,0,0.2)]"
                        key={name}
                    >
                        {/* Top accent */}
                        <div
                            className={`absolute left-0 right-0 top-0 h-0.75 ${
                                i === 1
                                    ? "bg-sahaj-orange"
                                    : "bg-sahaj-dark-accent"
                            }`}
                        />

                        {/* Icon */}
                        <div className="grid h-13 w-13 place-items-center rounded-[15px] border border-white/10 bg-white/10 text-sahaj-dark-accent transition-all duration-300 group-hover:scale-105 group-hover:bg-white/15">
                            <Icon size={24} />
                        </div>

                        {/* Role Label */}
                        <span className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.14em] text-sahaj-dark-accent">
                            {label}
                        </span>

                        {/* Role Name */}
                        <h3 className="mt-2 font-manrope text-[25px] font-extrabold tracking-tight text-white">
                            {name}
                        </h3>

                        {/* Description */}
                        <p className="mt-3 max-w-75 text-[13px] leading-[1.7] text-sahaj-dark-muted">
                            {text}
                        </p>

                        {/* CTA */}
                        <a
                            className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-extrabold text-white transition-all group-hover:gap-3"
                            href="#contact"
                        >
                            Calculate income
                            <ArrowRight
                                size={16}
                                className="text-sahaj-orange"
                            />
                        </a>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Roles;
