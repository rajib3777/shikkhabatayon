import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Lock, ArrowRight, ShieldCheck, User, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { demoCredentials } from '../data/mockData';

const Login = () => {
    const [role, setRole] = useState('student');
    const [credentials, setCredentials] = useState({
        email: demoCredentials.student.email,
        password: demoCredentials.student.password
    });
    const navigate = useNavigate();

    const handleRoleChange = (r) => {
        setRole(r);
        setCredentials({
            email: demoCredentials[r].email,
            password: demoCredentials[r].password
        });
    };

    const handleLogin = (e) => {
        e.preventDefault();
        if (role === 'admin') navigate('/admin');
        else if (role === 'teacher') navigate('/dashboard/teacher');
        else navigate('/dashboard/student');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#FAF9FF] relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-200/50 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-200/50 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center gap-12 relative z-10">
                {/* Left Side - Info */}
                <div className="hidden lg:block flex-1 space-y-10">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <h1 className="text-6xl font-black text-slate-900 leading-tight">
                            আপনার শেখার যাত্রায় <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-500">আবার স্বাগতম।</span>
                        </h1>
                        <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-md">
                            আপনার ড্যাশবোর্ডে প্রবেশ করুন এবং পড়াশোনা শুরু করুন যেখানে শেষ করেছিলেন।
                        </p>
                    </motion.div>

                    <div className="space-y-4">
                        <div className="p-6 bg-white rounded-3xl shadow-xl border border-purple-50 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center">
                                <BookOpen size={24} />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900">স্মার্ট ড্যাশবোর্ড</h4>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">আপনার প্রগতি ট্র্যাক করুন</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md"
                >
                    <div className="glass-card p-10 lg:p-12 border-white bg-white/80 shadow-3xl rounded-[3rem]">
                        <div className="text-center mb-10 space-y-3">
                            <Link to="/" className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-900 rounded-full text-white mb-2">
                                <BookOpen size={16} className="text-cyan-400" />
                                <span className="font-black text-[10px] tracking-[0.2em] uppercase">Shikkhabatayon</span>
                            </Link>
                            <h2 className="text-3xl font-black text-slate-900">লগইন করুন</h2>
                        </div>

                        {/* Role Selector */}
                        <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
                            {['student', 'teacher', 'admin'].map((r) => (
                                <button
                                    key={r}
                                    onClick={() => handleRoleChange(r)}
                                    className={`flex-1 py-3 px-4 rounded-xl text-xs font-black transition-all capitalize ${role === r ? 'bg-white text-purple-600 shadow-xl' : 'text-slate-500 hover:text-slate-900'
                                        }`}
                                >
                                    {r === 'student' ? 'শিক্ষার্থী' : r === 'teacher' ? 'শিক্ষক' : 'এডমিন'}
                                </button>
                            ))}
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">ইমেইল এড্রেস</label>
                                <div className="relative group">
                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-purple-600 transition-colors" size={20} />
                                    <input
                                        type="email"
                                        required
                                        value={credentials.email}
                                        onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                                        className="w-full bg-white border border-slate-100 rounded-[1.25rem] py-4 pl-14 pr-6 outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all font-bold text-sm shadow-sm"
                                        placeholder="demo@mail.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">পাসওয়ার্ড</label>
                                <div className="relative group">
                                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-purple-600 transition-colors" size={20} />
                                    <input
                                        type="password"
                                        required
                                        value={credentials.password}
                                        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                        className="w-full bg-white border border-slate-100 rounded-[1.25rem] py-4 pl-14 pr-6 outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all font-bold text-sm shadow-sm"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            {/* Demo Credentials Box */}
                            <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 flex items-start gap-3">
                                <Info size={16} className="text-purple-600 mt-1 shrink-0" />
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-purple-900 uppercase tracking-wider">ডেমো লগইন ইনফো</p>
                                    <p className="text-xs font-bold text-purple-600/80 leading-relaxed">
                                        ইমেইল: <span className="text-purple-900">{demoCredentials[role].email}</span> <br />
                                        পাসওয়ার্ড: <span className="text-purple-900">{demoCredentials[role].password}</span>
                                    </p>
                                </div>
                            </div>

                            <button type="submit" className="w-full btn-premium btn-primary-gradient py-5 text-lg shadow-2xl shadow-purple-900/20">
                                লগইন করুন
                                <ArrowRight size={20} />
                            </button>
                        </form>

                        <p className="text-center mt-10 text-sm font-bold text-slate-400">
                            একাউন্ট নেই? <Link to="/signup" className="text-purple-600 hover:scale-105 transition-transform inline-block font-black ml-1">নতুন একাউন্ট তৈরি করুন</Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
