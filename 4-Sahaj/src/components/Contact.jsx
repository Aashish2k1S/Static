import { ArrowRight, CircleHelp, Phone } from "lucide-react";

const Contact = () => {
    return (
        <section
            id="contact"
            className="bg-sahaj-surface px-3.75 pb-17.5 pt-5 md:px-7.5 md:pb-25 md:pt-10"
        >
            <div className="mx-auto grid max-w-300 grid-cols-1 gap-8.75 rounded-[22px] bg-linear-to-br from-sahaj-navy to-[#0d4b98] p-8 text-white md:grid-cols-1 md:gap-15 md:rounded-[28px] md:p-15 lg:grid-cols-[0.9fr_1.1fr]">
                {/* Contact copy */}
                <div className="contact-copy">
                    <span className="font-manrope text-[11px] font-extrabold tracking-[0.17em] text-sahaj-dark-accent">
                        NEW TO SAHAJ?
                    </span>

                    <h2 className="mt-3.25 font-manrope text-[38px] font-extrabold leading-[1.05] tracking-[-0.055em] text-white md:text-[46px]">
                        Let's start something
                        <br />
                        <em className="font-normal not-italic text-sahaj-orange">
                            meaningful.
                        </em>
                    </h2>

                    <p className="mt-5 max-w-102.5 leading-[1.65] text-[#bad0e9]">
                        Share your details and our team will help you take the
                        next step.
                    </p>

                    <div className="mt-7 flex flex-col gap-2.75 text-[13px] text-[#e2edf9]">
                        <span className="flex items-center gap-2.25">
                            <Phone size={17} />
                            +91 8388 088 088
                        </span>

                        <span className="flex items-center gap-2.25">
                            <CircleHelp size={17} />
                            support@sahaj.co.in
                        </span>
                    </div>
                </div>

                {/* Lead form */}
                <form
                    className="rounded-[20px] bg-white p-5 text-sahaj-navy md:p-6.75"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <label className="mb-3.75 block text-[11px] font-extrabold text-[#63738b]">
                        Name
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            className="mt-2 w-full rounded-[9px] border border-[#dce4ed] px-3.25 py-3 font-dm-sans text-sm font-normal text-sahaj-ink outline-none transition focus:border-[#7baee5] focus:ring-4 focus:ring-sahaj-blue/5"
                        />
                    </label>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        <label className="mb-3.75 block text-[11px] font-extrabold text-[#63738b]">
                            Pincode
                            <input
                                type="text"
                                inputMode="numeric"
                                placeholder="6-digit pincode"
                                className="mt-2 w-full rounded-[9px] border border-[#dce4ed] px-3.25 py-3 font-dm-sans text-sm font-normal text-sahaj-ink outline-none transition focus:border-[#7baee5] focus:ring-4 focus:ring-sahaj-blue/5"
                            />
                        </label>

                        <label className="mb-3.75 block text-[11px] font-extrabold text-[#63738b]">
                            Mobile number
                            <input
                                type="tel"
                                inputMode="numeric"
                                placeholder="10-digit mobile number"
                                className="mt-2 w-full rounded-[9px] border border-[#dce4ed] px-3.25 py-3 font-dm-sans text-sm font-normal text-sahaj-ink outline-none transition focus:border-[#7baee5] focus:ring-4 focus:ring-sahaj-blue/5"
                            />
                        </label>
                    </div>

                    <label className="mb-3.75 block text-[11px] font-extrabold text-[#63738b]">
                        What can we help you with?
                        <textarea
                            rows="3"
                            placeholder="Tell us a little about what you're looking for..."
                            className="mt-2 w-full resize-y rounded-[9px] border border-[#dce4ed] px-3.25 py-3 font-dm-sans text-sm font-normal text-sahaj-ink outline-none transition focus:border-[#7baee5] focus:ring-4 focus:ring-sahaj-blue/5"
                        />
                    </label>

                    <button
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-0 bg-sahaj-orange px-5 py-3.5 font-dm-sans text-sm font-extrabold text-white transition-all duration-200 hover:bg-[#e96d29] hover:-translate-y-0.5"
                        type="submit"
                    >
                        Send enquiry
                        <ArrowRight size={18} />
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
