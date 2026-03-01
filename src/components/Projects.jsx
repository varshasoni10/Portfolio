import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2, Database, ShieldCheck } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "FarmXChain",
            subtitle: "Blockchain Agricultural Traceability System",
            description: "A full-stack blockchain-based agricultural traceability platform enabling secure crop listing and verification using SHA-256 hashing for data integrity.",
            tech: ["React.js", "Spring Boot", "MySQL", "SHA-256"],
            features: [
                "Blockchain hashing for data integrity",
                "RESTful API integration",
                "Full CRUD functionality",
                "End-to-end frontend-backend communication"
            ],
            github: "https://github.com/varshasoni10/farmxchain",
            icon: <ShieldCheck className="text-primary" size={24} />
        },
        {
            title: "Library Management System",
            subtitle: "Java-based Enterprise Application",
            description: "Java-based application using JDBC and MySQL for managing books, users, and issue-return operations. Efficiently handles large datasets with optimized queries.",
            tech: ["Java", "JDBC", "MySQL", "Swing/FX"],
            features: [
                "CRUD operations on books/users",
                "Normalized database schema",
                "Efficient data handling",
                "Search and filter functionality"
            ],
            github: "https://github.com/varshasoni10/library-system",
            icon: <Database className="text-accent" size={24} />
        }
    ];

    return (
        <section id="projects" className="section-padding">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
                    <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="glass-card flex flex-col group overflow-hidden border-slate-700/50 hover:border-primary/30"
                        >
                            <div className="p-8 pb-4">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-surface rounded-2xl group-hover:scale-110 transition-transform">
                                        {project.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                                        <p className="text-primary text-sm font-medium">{project.subtitle}</p>
                                    </div>
                                </div>

                                <p className="text-slate-400 mb-6 line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tech.map((t, ti) => (
                                        <span key={ti} className="text-xs font-mono px-2 py-1 bg-primary/10 text-primary border border-primary/20 rounded">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="space-y-2 mb-8">
                                    {project.features.map((f, fi) => (
                                        <div key={fi} className="flex items-center gap-2 text-sm text-slate-300">
                                            <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                                            <span>{f}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-auto p-8 pt-0 border-t border-slate-700/30 bg-surface/30">
                                <div className="flex gap-4 pt-6">
                                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700">
                                        <Github size={18} />
                                        <span>View Repository</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
