import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Database, Layout } from 'lucide-react';
import sqlCert from '../assets/certifications/sql.png';
import reactCert from '../assets/certifications/react-certificate.png';

const Certifications = () => {
    const certs = [
        {
            title: "CS50: Introduction to Computer Science",
            issuer: "Harvard University",
            icon: <Award className="text-primary" />,
            color: "blue",
            image: null // Placeholder as no image was provided for this
        },
        {
            title: "CS50: Cybersecurity",
            issuer: "Harvard University",
            icon: <ShieldCheck className="text-red-500" />,
            color: "red",
            image: null // Placeholder as no image was provided for this
        },
        {
            title: "SQL (Basic)",
            issuer: "HackerRank",
            icon: <Database className="text-green-500" />,
            color: "green",
            image: sqlCert
        },
        {
            title: "Frontend Development (React)",
            issuer: "HackerRank",
            icon: <Layout className="text-accent" />,
            color: "indigo",
            image: reactCert
        }
    ];

    return (
        <section id="certifications" className="section-padding bg-surface/30">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications</h2>
                    <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {certs.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="glass-card flex flex-col items-center text-center group hover:bg-slate-800 transition-all duration-300 border-slate-700/30 overflow-hidden"
                        >
                            {cert.image ? (
                                <div className="w-full aspect-[4/3] bg-white overflow-hidden">
                                    <img src={cert.image} alt={cert.title} className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500" />
                                </div>
                            ) : (
                                <div className="w-full aspect-[4/3] bg-slate-900/50 flex items-center justify-center">
                                    <div className="p-4 bg-slate-900 rounded-2xl group-hover:rotate-12 transition-transform duration-300">
                                        {cert.icon}
                                    </div>
                                </div>
                            )}
                            <div className="p-6 w-full">
                                <h3 className="font-bold text-white mb-2 line-clamp-2">{cert.title}</h3>
                                <p className="text-slate-400 text-sm">{cert.issuer}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
