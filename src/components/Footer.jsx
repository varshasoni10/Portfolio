import React from 'react';

const Footer = () => {
    return (
        <footer className="py-12 border-t border-slate-800 text-center">
            <div className="max-w-7xl mx-auto px-6">
                <p className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
                    VS.
                </p>
                <p className="text-slate-500 text-sm">
                    &copy; {new Date().getFullYear()} Varsha Soni. All rights reserved.
                </p>
                <p className="text-slate-600 text-xs mt-2">
                    Built with React, Tailwind CSS, and Framer Motion.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
