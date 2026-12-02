import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import profile from "../../constants/profile";

const navLinks = [
    { title: "Home", href: "#hero" },
    { title: "About", href: "#about" },
    { title: "Projects", href: "#projects" },
    { title: "Skills", href: "#skills" },
    { title: "Journey", href: "#journey" },
    { title: "Contact", href: "#contact" },
];

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("#hero");
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    const getHref = (href) => location.pathname === "/" ? href : `/${href}`;

    useEffect(() => {
        if (location.pathname !== "/") {
            setActiveSection("");
            return undefined;
        }

        const updateActiveSection = () => {
            setScrolled(window.scrollY > 12);
            let current = "#hero";

            navLinks.forEach(({ href }) => {
                const section = document.querySelector(href);
                if (section && window.scrollY >= section.offsetTop - 180) {
                    current = href;
                }
            });

            setActiveSection(current);
        };

        updateActiveSection();
        window.addEventListener("scroll", updateActiveSection, { passive: true });
        return () => window.removeEventListener("scroll", updateActiveSection);
    }, [location.pathname]);

    useEffect(() => {
        setMobileOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    const closeMenu = () => setMobileOpen(false);

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 h-20 border-b transition-all duration-300 ${
                    scrolled
                        ? "border-slate-200/80 bg-white/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl"
                        : "border-slate-200/70 bg-white/95 backdrop-blur-md"
                }`}
            >
                <div className="container-custom flex h-full items-center justify-between gap-4">
                    <a href={getHref("#hero")} onClick={closeMenu} className="group flex shrink-0 items-center gap-3" aria-label="Siddartha Raj Subedi home">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sm font-extrabold tracking-tight text-white shadow-lg shadow-slate-900/10 transition-transform group-hover:-translate-y-0.5">
                            SS
                        </span>
                        <span className="leading-tight">
                            <span className="block text-[15px] font-bold tracking-tight text-slate-900 sm:text-base">
                                Siddartha<span className="text-emerald-600">.</span>
                            </span>
                            <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 sm:block">
                                Full Stack Developer
                            </span>
                        </span>
                    </a>

                    <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
                        {navLinks.map((item) => (
                            <a
                                key={item.title}
                                href={getHref(item.href)}
                                className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                                    activeSection === item.href
                                        ? "bg-emerald-50 text-emerald-800"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                                }`}
                            >
                                {item.title}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden shrink-0 items-center gap-3 xl:flex">
                        <a
                            href={profile.resume}
                            download="Siddartha_Raj_Subedi_Resume.pdf"
                            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-700 px-5 text-[13px] font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-lg hover:shadow-emerald-900/10"
                        >
                            <Download size={15} />
                            Download CV
                        </a>
                    </div>

                    <button
                        type="button"
                        aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen((open) => !open)}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:border-emerald-300 hover:text-emerald-700 xl:hidden"
                    >
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.button
                            type="button"
                            aria-label="Close navigation menu"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeMenu}
                            className="fixed inset-0 z-[60] bg-slate-950/35 backdrop-blur-sm xl:hidden"
                        />
                        <motion.aside
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="fixed right-0 top-0 z-[70] flex h-dvh w-[min(88vw,380px)] flex-col bg-white p-6 shadow-2xl xl:hidden"
                            aria-label="Mobile navigation"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white">SS</span>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">Siddartha.</p>
                                        <p className="text-xs text-slate-500">Portfolio</p>
                                    </div>
                                </div>
                                <button type="button" onClick={closeMenu} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200">
                                    <X size={19} />
                                </button>
                            </div>

                            <div className="my-7 h-px bg-slate-100" />

                            <nav aria-label="Mobile navigation links" className="flex flex-col gap-1">
                                {navLinks.map((item, index) => (
                                    <motion.a
                                        key={item.title}
                                        href={getHref(item.href)}
                                        onClick={closeMenu}
                                        initial={{ opacity: 0, x: 12 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.035 }}
                                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                                            activeSection === item.href
                                                ? "bg-emerald-50 text-emerald-800"
                                                : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
                                        }`}
                                    >
                                        {item.title}
                                        <ArrowUpRight size={16} />
                                    </motion.a>
                                ))}
                            </nav>

                            <div className="mt-auto pt-8">
                                <a
                                    href={profile.resume}
                                    download="Siddartha_Raj_Subedi_Resume.pdf"
                                    onClick={closeMenu}
                                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800"
                                >
                                    <Download size={16} />
                                    Download Resume
                                </a>
                                <p className="mt-4 text-center text-xs text-slate-400">Designed & built with React</p>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
