import React from 'react';
import { motion } from 'framer-motion';
import { Database, Layout, Server, Code, Settings } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: "Backend Development",
            icon: <Server className="text-primary" />,
            skills: ["Java", "C", "Spring Boot", "REST API Development"]
        },
        {
            title: "Frontend Development",
            icon: <Layout className="text-accent" />,
            skills: ["React.js", "JavaScript", "HTML5", "CSS3"]
        },
        {
            title: "Databases",
            icon: <Database className="text-green-500" />,
            skills: ["MySQL", "DBMS"]
        },
        {
            title: "Concepts",
            icon: <Code className="text-yellow-500" />,
            skills: ["Data Structures & Algorithms", "OOP", "SDLC", "Problem Solving"]
        },
        {
            title: "Tools & Version Control",
            icon: <Settings className="text-slate-400" />,
            skills: ["Git", "GitHub", "IntelliJ IDEA", "VS Code", "Eclipse"]
        }
    ];

    return (
        <section id="skills" className="section-padding">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
                    <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-card p-8 group hover:border-primary/50 transition-all duration-300"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-slate-900/50 rounded-xl group-hover:scale-110 transition-transform">
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold">{category.title}</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, sIndex) => (
                                    <span
                                        key={sIndex}
                                        className="px-3 py-1 bg-surface border border-slate-700 rounded-full text-sm text-slate-300 group-hover:bg-slate-700/50 transition-colors"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
