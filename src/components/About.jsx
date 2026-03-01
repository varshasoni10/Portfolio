import React from 'react';
import { motion } from 'framer-motion';
import { User, GraduationCap, MapPin, Briefcase } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="section-padding bg-surface/30">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
                    <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-slate-300 text-lg leading-relaxed mb-6">
                            Final-year B.Tech student in Electronics and Communication Engineering with hands-on experience
                            in full-stack development using <span className="text-primary font-medium">Spring Boot, React.js, and MySQL</span>.
                        </p>
                        <p className="text-slate-300 text-lg leading-relaxed mb-8">
                            Completed structured internship at <span className="text-white font-medium">Infosys Springboard</span> with exposure
                            to agile workflows, version control, and backend architecture design. Passionate about building
                            scalable backend systems and solving complex problems using Java and DSA.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 text-slate-400">
                                <MapPin size={20} className="text-primary" />
                                <span>Jaipur, RJ</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-400">
                                <Briefcase size={20} className="text-primary" />
                                <span>Open to Work</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="glass-card p-6 border-slate-700/30">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                                    <GraduationCap size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1">Bachelor of Technology</h3>
                                    <p className="text-slate-400">Electronics and Communication Engineering</p>
                                    <p className="text-sm text-slate-500 mt-2">2022 - 2026 (Expected)</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card p-6 border-slate-700/30">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-accent/10 rounded-xl text-accent">
                                    <User size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1">Self Taught Developer</h3>
                                    <p className="text-slate-400">Building full-stack web applications</p>
                                    <p className="text-sm text-slate-500 mt-2">Personal projects & internships</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
