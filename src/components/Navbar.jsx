import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, User, LogIn, ArrowRight, Bell, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    // Check if we are on a dashboard or admin page to show a different navbar state
    const isDashboard = location.pathname.includes('dashboard') || location.pathname.includes('admin');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'হোম', path: '/' },
        { name: 'কোর্সসমূহ', path: '/courses' },
        { name: 'শিক্ষকবৃন্দ', path: '/teachers' },
        { name: 'সম্বন্ধে', path: '/about' },
    ];

    if (isDashboard) return null; // Dashboards have their own specialized sidebars/headers

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-6'
            }`}>
            <div className="container-custom">
                <div className={`glass-main rounded-2xl border-white/40 px-6 py-3 flex items-center justify-between transition-all duration-500 ${isScrolled ? 'shadow-xl bg-white/90' : 'bg-white/70'
                    }`}>
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-purple-600 p-1.5 rounded-lg text-white group-hover:rotate-12 transition-transform">
                            <BookOpen size={20} />
                        </div>
                        <span className="text-xl font-black tracking-tighter text-slate-900">শিক্ষাবাতায়ন</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-sm font-black text-slate-600 hover:text-purple-600 transition-colors uppercase tracking-widest"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="hidden lg:flex items-center gap-4">
                        <Link to="/login" className="text-sm font-black text-slate-600 hover:text-purple-600 transition-colors px-4 py-2">
                            লগইন
                        </Link>
                        <Link to="/signup" className="btn-premium btn-primary-gradient px-6 py-2.5 text-xs">
                            শুরু করুন
                            <ArrowRight size={14} />
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="lg:hidden p-2 text-slate-600"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="lg:hidden absolute top-full left-0 right-0 mt-4 px-6"
                    >
                        <div className="glass-main rounded-3xl p-8 space-y-6 shadow-2xl border-white/60">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-lg font-black text-slate-800 hover:text-purple-600"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-6 border-t border-slate-100 flex flex-col gap-4">
                                <Link
                                    to="/login"
                                    className="w-full py-4 rounded-xl text-center font-black text-slate-800 bg-slate-50"
                                    onClick={() => setIsOpen(false)}
                                >
                                    লগইন
                                </Link>
                                <Link
                                    to="/signup"
                                    className="w-full btn-premium btn-primary-gradient py-4"
                                    onClick={() => setIsOpen(false)}
                                >
                                    শুরু করুন
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
