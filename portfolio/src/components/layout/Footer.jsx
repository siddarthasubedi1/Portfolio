import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import profile from "../../constants/profile";

const Footer = () => {
    const year = new Date().getFullYear();
    const links = [
        { title: "Home", href: "/#hero" },
        { title: "About", href: "/#about" },
        { title: "Projects", href: "/#projects" },
        { title: "Skills", href: "/#skills" },
        { title: "Journey", href: "/#journey" },
        { title: "Contact", href: "/#contact" },
    ];

    return (
        <footer className="site-footer relative overflow-hidden border-t border-slate-800 bg-[#101a18] text-white">
            <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-emerald-500/10 blur-[100px]" />
            <div className="container-custom relative z-10">
                <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.5fr_.7fr_.9fr] lg:gap-16 lg:py-20">
                    <div>
                        <a href="/#hero" className="inline-flex items-center gap-3" aria-label="Back to portfolio home">
                            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-sm font-extrabold text-white">SS</span>
                            <span>
                                <span className="block text-base font-bold text-white">Siddartha Raj Subedi</span>
                                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-400">Full Stack Developer</span>
                            </span>
                        </a>
                        <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">
                            Computer System Engineering student focused on building thoughtful, responsive web applications with React, Django REST Framework and PostgreSQL.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2.5">
                            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="footer-social"><FaGithub size={17} /></a>
                            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer-social"><FaLinkedinIn size={17} /></a>
                            <a href={`mailto:${profile.email}`} aria-label="Email" className="footer-social"><Mail size={17} /></a>
                        </div>
                    </div>

                    <div>
                        <h2 className="footer-heading">Explore</h2>
                        <nav className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-1">
                            {links.map((link) => (
                                <a key={link.title} href={link.href} className="footer-link">
                                    {link.title}<ArrowUpRight size={13} />
                                </a>
                            ))}
                        </nav>
                    </div>

                    <div>
                        <h2 className="footer-heading">Let&apos;s connect</h2>
                        <p className="mt-5 max-w-xs text-sm leading-7 text-slate-300">
                            Interested in internship opportunities, collaboration or discussing a project? I&apos;d be glad to hear from you.
                        </p>
                        <a href={`mailto:${profile.email}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-white">
                            <Mail size={16} /> {profile.email}
                        </a>
                        <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
                            <MapPin size={15} /> {profile.location}
                        </div>
                        <a href={profile.resume} download="Siddartha_Raj_Subedi_Resume.pdf" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-white transition hover:border-emerald-400 hover:bg-emerald-500/10">
                            <Download size={15} /> Download CV
                        </a>
                    </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
                    <p className="text-xs text-slate-400">© {year} Siddartha Raj Subedi. All rights reserved.</p>
                    <a href="/#hero" className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-300 transition hover:text-emerald-300">
                        Back to top <ArrowUpRight size={14} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
