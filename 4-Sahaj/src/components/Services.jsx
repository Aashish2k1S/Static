import { ChevronRight } from "lucide-react";
import { services } from "../data/services";

const Services = () => {
    return (
        <section
            className="bg-sahaj-surface px-7.5 py-22.5 lg:py-26.72"
            id="services"
        >
            <div className="mx-auto max-w-315">
                {/* Section Heading */}
                <div className="mb-10.5 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                    <div>
                        <span className="font-manrope text-[11px] font-extrabold tracking-[0.17em] text-sahaj-orange">
                            OUR SERVICES
                        </span>

                        <h2 className="mt-2.5 max-w-150 font-manrope text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.1] tracking-[-0.04em] text-sahaj-navy">
                            Everything your community needs.
                        </h2>
                    </div>

                    <p className="max-w-107.5 text-[15px] leading-[1.7] text-sahaj-muted lg:pb-1">
                        Give citizens convenient access to essential digital
                        services, right from their neighbourhood.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {services.map(({ icon: Icon, title, items }, i) => (
                        <article
                            className={`group rounded-[20px] border border-sahaj-border bg-white p-6.25 transition-all duration-300 hover:-translate-y-1 hover:border-sahaj-blue/20 hover:shadow-[0_20px_45px_rgba(18,52,90,0.08)] ${
                                i % 3 === 0
                                    ? "border-t-[3px] border-t-sahaj-blue"
                                    : i % 3 === 1
                                      ? "border-t-[3px] border-t-sahaj-orange"
                                      : i % 3 === 2
                                        ? "border-t-[3px] border-t-[#5b8def]"
                                        : ""
                            }`}
                            key={title}
                        >
                            {/* Icon */}
                            <div className="mb-5.5 grid h-12.5 w-12.5 place-items-center rounded-[14px] bg-sahaj-sky text-sahaj-blue transition-transform duration-300 group-hover:scale-105">
                                <Icon size={24} />
                            </div>

                            {/* Title */}
                            <h3 className="font-manrope text-[19px] font-extrabold text-sahaj-navy">
                                {title}
                            </h3>

                            {/* Service Items */}
                            <div className="mt-4.75 flex flex-wrap gap-2">
                                {items.map((item) => (
                                    <span
                                        className="rounded-lg bg-[#f2f6fb] px-2.25 py-1.75 text-[11px] font-semibold text-[#60718a]"
                                        key={item}
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>

                            {/* Link */}
                            <a
                                className="mt-5.5 inline-flex items-center gap-1 text-xs font-extrabold text-sahaj-blue transition-all group-hover:gap-2"
                                href="#contact"
                            >
                                View services
                                <ChevronRight size={15} />
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
