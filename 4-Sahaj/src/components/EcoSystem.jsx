import { partners } from "../data/partners";

const EcoSystem = () => {
    return (
        <section className="px-5 pb-20 pt-18.75 md:px-7.5 md:py-26.25">
            <div className="mx-auto max-w-315">
                <div className="mb-10.5 flex flex-col items-center text-center">
                    <span className="font-manrope text-[11px] font-extrabold tracking-[0.17em] text-sahaj-blue">
                        OUR ECOSYSTEM
                    </span>

                    <h2 className="mt-3.25 max-w-180 font-manrope text-[35px] font-extrabold leading-[1.05] tracking-[-0.055em] text-sahaj-navy md:text-[45px]">
                        Connected to the names you trust.
                    </h2>

                    <p className="max-w-142.5 leading-[1.65] text-sahaj-muted">
                        We work with leading brands across banking, travel,
                        education, payments and technology.
                    </p>
                </div>

                <div className="mt-8.75 flex flex-wrap justify-center gap-2 md:gap-3">
                    {partners.map((partner) => (
                        <div
                            key={partner}
                            className="min-w-21.25 rounded-xl border border-sahaj-border bg-white px-3.25 py-3 text-center font-manrope text-[13px] font-bold text-[#5e6f86] transition-all duration-200 hover:-translate-y-0.5 hover:border-sahaj-blue/30 hover:text-sahaj-blue md:min-w-25 md:px-5.25 md:py-3.75"
                        >
                            {partner}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EcoSystem;
