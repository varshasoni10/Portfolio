import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Building2, CheckCircle2 } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            role: "Software Development Intern / Trainee",
            company: "Infosys Springboard – Infosys Ltd.",
            duration: "Nov 2025 – Feb 2026",
            responsibilities: [
                "Completed structured industry-oriented internship in Java and SDLC practices",
                "Built FarmXChain full-stack project using React, Spring Boot, and MySQL",
                "Designed RESTful APIs for secure backend communication",
                "Practiced DSA for coding proficiency",
                "Worked with agile workflows and Git version control"
            ]
        }
    ];

    return (
        <section id="experience" className="section-padding bg-surface/30">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Experience</h2>
                    <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="relative border-l-2 border-slate-800 ml-4 py-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-12 relative pl-12"
                        >
                            <div className="absolute left-[-11px] top-0 w-5 h-5 bg-primary rounded-full border-4 border-background" />

                            <div className="glass-card p-8 border-slate-700/30">
                                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                                        <div className="flex items-center gap-2 text-primary font-medium">
                                            <Building2 size={18} />
                                            <span>{exp.company}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 px-4 py-1.5 bg-surface rounded-full text-sm text-slate-400 border border-slate-700">
                                        <Calendar size={16} />
                                        <span>{exp.duration}</span>
                                    </div>
                                </div>

                                <ul className="space-y-4">
                                    {exp.responsibilities.map((resp, rIndex) => (
                                        <li key={rIndex} className="flex items-start gap-3 text-slate-300">
                                            <CheckCircle2 size={18} className="text-primary mt-1 shrink-0" />
                                            <span>{resp}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
