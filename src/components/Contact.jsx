import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Github, Linkedin, ExternalLink } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section-padding bg-surface/30">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Contact Me</h2>
                    <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
                        <p className="text-slate-400 mb-8 leading-relaxed">
                            I'm currently looking for new opportunities as a Java Backend or Full Stack Developer.
                            If you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 group">
                                <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Email</p>
                                    <p className="text-lg text-slate-200">sonivarsha921@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="p-3 bg-accent/10 rounded-xl text-accent group-hover:bg-accent group-hover:text-white transition-all">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Location</p>
                                    <p className="text-lg text-slate-200">Jaipur, Rajasthan, India</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-10 border-t border-slate-700/50">
                            <p className="text-slate-300 font-medium mb-4">Social Links</p>
                            <div className="flex gap-4">
                                <a href="#" className="p-3 bg-slate-800 rounded-xl text-slate-300 hover:text-white transition-colors">
                                    <Github size={20} />
                                </a>
                                <a href="#" className="p-3 bg-slate-800 rounded-xl text-slate-300 hover:text-white transition-colors">
                                    <Linkedin size={20} />
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <form className="glass-card p-10 border-slate-700/30 shadow-xl" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-slate-200 focus:outline-none focus:border-primary transition-colors"
                                        placeholder="Varsha Soni"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-slate-200 focus:outline-none focus:border-primary transition-colors"
                                        placeholder="sonivarsha921@gmail.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                                    <textarea
                                        rows="4"
                                        className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-slate-200 focus:outline-none focus:border-primary transition-colors"
                                        placeholder="Your message here..."
                                    />
                                </div>
                                <button className="btn-primary w-full flex items-center justify-center gap-2 py-4">
                                    <span>Send Message</span>
                                    <Send size={18} />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
