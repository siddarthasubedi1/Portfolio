import { motion } from "framer-motion";
import { CalendarDays, GraduationCap, MapPin } from "lucide-react";

const Education = () => {
    const technologies = [
        "Python", "React", "Django", "REST APIs",
        "Tailwind CSS", "PostgreSQL", "Git", "Vercel",
    ];

    return (
        <section id="education" className="scroll-mt-28 bg-[#f7f9f7] py-20 sm:py-24 lg:py-28">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-12 max-w-3xl text-center"
                >
                    <span className="section-badge">Education</span>
                    <h2 className="section-title">My academic journey</h2>
                    <p className="section-description">
                        My education gives me a foundation in computing and software engineering, while practical projects help me turn that knowledge into useful applications.
                    </p>
                </motion.div>

                <motion.article
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                    viewport={{ once: true }}
                    className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_16px_50px_rgba(15,23,42,0.045)] sm:p-9 lg:p-10"
                >
                    <div className="flex flex-col gap-7 md:flex-row md:items-start md:justify-between">
                        <div className="flex items-start gap-4 sm:gap-5">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 sm:h-14 sm:w-14">
                                <GraduationCap size={27} />
                            </span>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Undergraduate degree</p>
                                <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-slate-900 sm:text-2xl">
                                    BSc (Hons) Computer System Engineering
                                </h3>
                                <p className="mt-2 text-base font-semibold text-slate-700">ISMT College, Nepal</p>
                                <p className="mt-2 max-w-xl text-sm leading-7 text-slate-500">
                                    Affiliated with the University of Sunderland, United Kingdom.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 md:min-w-52">
                            <span className="flex items-center gap-2"><CalendarDays size={16} className="text-emerald-700" /> Currently pursuing</span>
                            <span className="flex items-center gap-2"><MapPin size={16} className="text-emerald-700" /> Pokhara, Nepal</span>
                        </div>
                    </div>

                    <div className="mt-8 border-t border-slate-100 pt-7">
                        <h4 className="text-sm font-bold text-slate-900">Relevant technologies</h4>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {technologies.map((technology) => (
                                <span key={technology} className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600">
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.article>
            </div>
        </section>
    );
};

export default Education;
