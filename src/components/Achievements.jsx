import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Code, Heart } from 'lucide-react';

const Achievements = () => {
    const achievements = [
        {
            title: "2nd Position – Circuit Mania",
            event: "Zephyr Technical Event",
            icon: <Trophy className="text-yellow-500" />
        },
        {
            title: "2-Star Java Rating",
            event: "HackerRank",
            icon: <Star className="text-primary" />
        },
        {
            title: "Social Summer of Code Contributor",
            event: "Open Source Contribution",
            icon: <Code className="text-accent" />
        },
        {
            title: "First Prize – Gyration Cultural Program",
            event: "2024 & 2025",
            icon: <Heart className="text-red-500" />
        }
    ];

    return (
        <section id="achievements" className="section-padding">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Achievements</h2>
                    <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {achievements.map((achive, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-card p-6 flex items-start gap-4 border-slate-700/30 hover:border-slate-500/50 transition-colors"
                        >
                            <div className="p-3 bg-slate-900 rounded-xl">
                                {achive.icon}
                            </div>
                            <div>
                                <h3 className="font-bold text-white mb-1">{achive.title}</h3>
                                <p className="text-slate-400 text-sm">{achive.event}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
