import { ArrowRight, LockKeyhole, Phone } from "lucide-react";
import { Link } from "react-router";

const Login = () => {
    return (
        <main className="min-h-screen bg-sahaj-surface">
            <div className="grid min-h-screen lg:grid-cols-2">
                {/* Brand panel */}
                <div className="hidden bg-linear-to-br from-sahaj-navy to-[#0d4d9e] p-12 text-white lg:flex lg:flex-col lg:justify-between">
                    <Link
                        to="/"
                        className="flex w-fit items-center gap-2 font-manrope text-[17px] font-extrabold tracking-[0.02em]"
                    >
                        <span className="grid h-9.5 w-9.5 place-items-center rounded-[11px] bg-white/10 text-[22px]">
                            S
                        </span>

                        <span className="flex flex-col leading-none">
                            SAHAJ
                            <span className="mt-1 text-[9px] tracking-[0.24em] text-sahaj-dark-muted">
                                RETAIL
                            </span>
                        </span>
                    </Link>

                    <div className="max-w-md">
                        <span className="font-manrope text-[11px] font-extrabold tracking-[0.17em] text-sahaj-dark-accent">
                            SAHAJ RETAIL
                        </span>

                        <h1 className="mt-5 font-manrope text-5xl font-extrabold leading-[1.05] tracking-[-0.055em]">
                            One place for your digital journey.
                        </h1>

                        <p className="mt-6 leading-7 text-sahaj-dark-muted">
                            Access your Sahaj account and manage your digital
                            services securely.
                        </p>
                    </div>

                    <p className="text-xs text-sahaj-dark-muted">
                        © {new Date().getFullYear()} Sahaj Retail. All rights
                        reserved.
                    </p>
                </div>

                {/* Login form */}
                <div className="flex items-center justify-center px-5 py-10 md:px-10">
                    <div className="w-full max-w-md">
                        {/* Mobile brand */}
                        <Link
                            to="/"
                            className="mb-12 flex w-fit items-center gap-2 font-manrope text-[17px] font-extrabold tracking-[0.02em] text-sahaj-navy lg:hidden"
                        >
                            <span className="grid h-9.5 w-9.5 place-items-center rounded-[11px] bg-sahaj-navy text-[22px] text-white">
                                S
                            </span>

                            <span className="flex flex-col leading-none">
                                SAHAJ
                                <span className="mt-1 text-[9px] tracking-[0.24em] text-sahaj-muted">
                                    RETAIL
                                </span>
                            </span>
                        </Link>

                        <div className="rounded-2xl bg-white p-7 shadow-[0_20px_60px_rgba(16,33,59,0.08)] md:p-9">
                            <div>
                                <h2 className="font-manrope text-3xl font-extrabold tracking-[-0.04em] text-sahaj-navy">
                                    Welcome back
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-sahaj-muted">
                                    Sign in to continue to your Sahaj account.
                                </p>
                            </div>

                            <form
                                className="mt-8 space-y-5"
                                onSubmit={(e) => e.preventDefault()}
                            >
                                <label className="block text-xs font-extrabold text-sahaj-muted">
                                    Mobile number
                                    <div className="relative mt-2">
                                        <Phone
                                            size={17}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-sahaj-muted"
                                        />

                                        <input
                                            type="tel"
                                            inputMode="numeric"
                                            placeholder="Enter your mobile number"
                                            className="w-full rounded-xl border border-sahaj-border py-3 pl-10 pr-3 text-sm text-sahaj-ink outline-none transition focus:border-sahaj-blue focus:ring-4 focus:ring-sahaj-blue/5"
                                        />
                                    </div>
                                </label>

                                <label className="block text-xs font-extrabold text-sahaj-muted">
                                    Password
                                    <div className="relative mt-2">
                                        <LockKeyhole
                                            size={17}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-sahaj-muted"
                                        />

                                        <input
                                            type="password"
                                            placeholder="Enter your password"
                                            className="w-full rounded-xl border border-sahaj-border py-3 pl-10 pr-3 text-sm text-sahaj-ink outline-none transition focus:border-sahaj-blue focus:ring-4 focus:ring-sahaj-blue/5"
                                        />
                                    </div>
                                </label>

                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-sahaj-navy px-5 py-3.5 font-manrope text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-sahaj-blue"
                                >
                                    Login
                                    <ArrowRight size={18} />
                                </button>
                            </form>

                            <p className="mt-6 text-center text-xs text-sahaj-muted">
                                Don't have an account?{" "}
                                <Link
                                    to="/#contact"
                                    className="font-bold text-sahaj-blue hover:underline"
                                >
                                    Get in touch
                                </Link>
                            </p>
                        </div>

                        <Link
                            to="/"
                            className="mt-6 block text-center text-xs font-bold text-sahaj-muted transition hover:text-sahaj-blue"
                        >
                            ← Back to Sahaj
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Login;
