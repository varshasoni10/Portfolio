import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Code2, Download, ExternalLink } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />

            <div className="section-padding relative z-10 w-full">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
                        >
                            Available for Opportunities
                        </motion.span>

                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                            Hi, I'm <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Varsha Soni</span>
                        </h1>

                        <h2 className="text-xl md:text-2xl text-slate-400 font-medium mb-8">
                            Java Backend Developer | Spring Boot | React
                        </h2>

                        <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-lg">
                            Full stack software engineer with strong foundation in Java, Spring Boot, and Data Structures & Algorithms.
                            Experienced in building scalable backend systems and RESTful APIs.
                        </p>

                        <div className="flex flex-wrap gap-4 mb-10">
                            <button className="btn-primary flex items-center gap-2 group shadow-lg shadow-primary/20">
                                <Download size={18} className="group-hover:translate-y-1 transition-transform" />
                                Download Resume
                            </button>
                            <div className="flex items-center gap-3">
                                <a href="https://github.com/varshasoni10" target="_blank" rel="noopener noreferrer"
                                    className="p-3 bg-surface border border-slate-700 rounded-xl text-slate-400 hover:text-white hover:border-slate-500 transition-all">
                                    <Github size={20} />
                                </a>
                                <a href="https://linkedin.com/in/varshasoni" target="_blank" rel="noopener noreferrer"
                                    className="p-3 bg-surface border border-slate-700 rounded-xl text-slate-400 hover:text-white hover:border-slate-500 transition-all">
                                    <Linkedin size={20} />
                                </a>
                                <a href="https://leetcode.com/varshasoni" target="_blank" rel="noopener noreferrer"
                                    className="p-3 bg-surface border border-slate-700 rounded-xl text-slate-400 hover:text-white hover:border-slate-500 transition-all">
                                    <Code2 size={20} />
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hidden md:block"
                    >
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/30 rounded-3xl blur-2xl -z-10" />
                            <div className="glass-card p-8 border-slate-700/50">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                </div>
                                <div className="space-y-4 font-mono text-sm">
                                    <p className="text-primary">const <span className="text-slate-200">developer</span> = &#123;</p>
                                    <p className="pl-4 text-slate-400">name: <span className="text-accent">'Varsha Soni'</span>,</p>
                                    <p className="pl-4 text-slate-400">role: <span className="text-accent">'Java Backend Developer'</span>,</p>
                                    <p className="pl-4 text-slate-400">location: <span className="text-accent">'Jaipur, Rajasthan'</span>,</p>
                                    <p className="pl-4 text-slate-400">passions: [<span className="text-accent">'Scalable Systems'</span>, <span className="text-accent">'Problem Solving'</span>],</p>
                                    <p className="text-primary">&#125;;</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
