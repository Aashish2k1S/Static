const Partners = () => {
    return (
        <section className="bg-white px-7.5 py-22.5 lg:py-27.5" id="partner">
            <div className="mx-auto grid max-w-295 items-center gap-17.5 lg:grid-cols-[1.1fr_0.9fr]">
                {/* Content */}
                <div>
                    <span className="font-manrope text-[11px] font-extrabold tracking-[0.17em] text-sahaj-orange">
                        WHY PARTNER WITH SAHAJ?
                    </span>

                    <h2 className="mt-2.5 max-w-162.5 font-manrope text-[clamp(34px,4vw,50px)] font-extrabold leading-[1.08] tracking-[-0.045em] text-sahaj-navy">
                        A network built for{" "}
                        <em className="not-italic text-sahaj-orange">
                            real impact.
                        </em>
                    </h2>

                    <p className="mt-5 max-w-155 text-[17px] leading-[1.75] text-sahaj-muted">
                        Sahaj combines technology with a strong local retail
                        network to make financial and digital inclusion
                        practical for rural communities.
                    </p>

                    {/* Impact List */}
                    <div className="mt-9.5 flex flex-col">
                        {/* Item 01 */}
                        <div className="flex gap-5 border-b border-sahaj-border py-5.5 first:pt-0">
                            <span className="shrink-0 font-manrope text-[13px] font-extrabold tracking-[0.08em] text-sahaj-blue">
                                01
                            </span>

                            <div>
                                <h3 className="font-manrope text-[17px] font-extrabold text-sahaj-navy">
                                    Local by design
                                </h3>

                                <p className="mt-1.5 max-w-135 text-[13px] leading-[1.65] text-sahaj-muted">
                                    Services are delivered through trusted
                                    entrepreneurs who understand their
                                    communities.
                                </p>
                            </div>
                        </div>

                        {/* Item 02 */}
                        <div className="flex gap-5 border-b border-sahaj-border py-5.5">
                            <span className="shrink-0 font-manrope text-[13px] font-extrabold tracking-[0.08em] text-sahaj-blue">
                                02
                            </span>

                            <div>
                                <h3 className="font-manrope text-[17px] font-extrabold text-sahaj-navy">
                                    More ways to earn
                                </h3>

                                <p className="mt-1.5 max-w-135 text-[13px] leading-[1.65] text-sahaj-muted">
                                    Multiple service categories create
                                    opportunities to grow a sustainable local
                                    business.
                                </p>
                            </div>
                        </div>

                        {/* Item 03 */}
                        <div className="flex gap-5 py-5.5">
                            <span className="shrink-0 font-manrope text-[13px] font-extrabold tracking-[0.08em] text-sahaj-blue">
                                03
                            </span>

                            <div>
                                <h3 className="font-manrope text-[17px] font-extrabold text-sahaj-navy">
                                    Technology that works
                                </h3>

                                <p className="mt-1.5 max-w-135 text-[13px] leading-[1.65] text-sahaj-muted">
                                    A digital-first platform helps retailers
                                    serve customers faster and more efficiently.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Impact Visual */}
                <div className="relative flex min-h-105 items-center justify-center">
                    {/* Background Glow */}
                    <div className="absolute h-77.5 w-77.5 rounded-full bg-sahaj-sky blur-[1px]" />

                    {/* Decorative Ring */}
                    <div className="absolute h-90 w-90 rounded-full border border-sahaj-blue/10 sm:h-100 sm:w-100" />

                    <div className="absolute h-72.5 w-72.5 rounded-full border border-dashed border-sahaj-blue/20 sm:h-80 sm:w-80" />

                    {/* Main Ring */}
                    <div className="relative z-10 grid h-53.25 w-53.75 place-items-center rounded-full border-18 border-white bg-linear-to-br from-sahaj-blue to-sahaj-navy shadow-[0_25px_60px_rgba(9,44,99,0.2)] sm:h-58.75 sm:w-75">
                        <div className="grid h-42.5 w-42.5 place-items-center rounded-full border border-white/15 bg-white/5 text-center text-[11px] font-bold tracking-[0.2em] text-white sm:h-46.25 sm:w-46.25">
                            SAHAJ
                            <br />
                            <b className="text-[15px] tracking-[0.12em]">
                                NETWORK
                            </b>
                        </div>
                    </div>

                    {/* Top Metric */}
                    <div className="absolute right-[2%] top-[5%] z-20 rounded-[17px] border border-sahaj-border bg-white px-4.75 py-3.75 shadow-[0_18px_40px_rgba(18,52,90,0.09)] sm:right-[5%]">
                        <strong className="block font-manrope text-[24px] font-extrabold text-sahaj-navy">
                            3.3L+
                        </strong>

                        <span className="mt-0.5 block text-[10px] font-semibold text-sahaj-muted">
                            Retail outlets
                        </span>
                    </div>

                    {/* Bottom Metric */}
                    <div className="absolute bottom-[5%] left-[2%] z-20 rounded-[17px] border border-sahaj-border bg-white px-4.75 py-3.75 shadow-[0_18px_40px_rgba(18,52,90,0.09)] sm:left-[5%]">
                        <strong className="block font-manrope text-[24px] font-extrabold text-sahaj-orange">
                            32
                        </strong>

                        <span className="mt-0.5 block text-[10px] font-semibold text-sahaj-muted">
                            States & UTs
                        </span>
                    </div>

                    {/* Decorative Nodes */}
                    <span className="absolute left-[14%] top-[20%] h-2.5 w-2.5 rounded-full bg-sahaj-orange shadow-[0_0_0_6px_rgba(244,123,53,0.1)]" />

                    <span className="absolute bottom-[22%] right-[13%] h-2.5 w-2.5 rounded-full bg-sahaj-blue shadow-[0_0_0_6px_rgba(11,86,181,0.1)]" />
                </div>
            </div>
        </section>
    );
};

export default Partners;
