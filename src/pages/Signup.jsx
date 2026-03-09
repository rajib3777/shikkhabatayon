import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, User, Mail, Lock, ArrowRight, ShieldCheck, Sparkles, GraduationCap, School } from 'lucide-react';
import { motion } from 'framer-motion';

const Signup = () => {
    const [role, setRole] = useState('student');
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        navigate('/login');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#FAF9FF] relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="bg-orb w-[500px] h-[500px] bg-blue-100 -bottom-20 -left-20 animate-float" style={{ animationDelay: '1s' }}></div>
            <div className="bg-orb w-[400px] h-[400px] bg-purple-100 top-20 right-20 animate-float"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-lg relative z-10"
            >
                <div className="glass-card p-8 lg:p-10 border-white/60 bg-white/70">
                    <div className="text-center mb-8 space-y-3">
                        <Link to="/" className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 rounded-lg text-purple-600 border border-purple-100 mb-2">
                            <BookOpen size={18} />
                            <span className="font-black text-sm tracking-tighter">শিক্ষাবাতায়ন</span>
                        </Link>
                        <h2 className="text-2xl lg:text-3xl font-black text-slate-900">নতুনের জয়গান</h2>
                        <p className="text-sm font-medium text-slate-500">আপনার পছন্দের ভূমিকা নির্বাচন করুন</p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-8">
                        {[
                            { id: 'student', label: 'শিক্ষার্থী', icon: <User size={18} /> },
                            { id: 'teacher', label: 'শিক্ষক', icon: <GraduationCap size={18} /> },
                            { id: 'coaching', label: 'কোচিং', icon: <School size={18} /> }
                        ].map((r) => (
                            <button
                                key={r.id}
                                onClick={() => setRole(r.id)}
                                className={`flex flex-col items-center justify-center py-4 px-2 rounded-2xl border-2 transition-all duration-300 ${role === r.id
                                        ? 'bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-100'
                                        : 'bg-white border-slate-100 text-slate-500 hover:border-purple-200'
                                    }`}
                            >
                                <div className={`mb-2 p-2 rounded-xl ${role === r.id ? 'bg-white/20' : 'bg-slate-50'}`}>
                                    {r.icon}
                                </div>
                                <span className="text-xs font-black tracking-tight">{r.label}</span>
                            </button>
                        ))}
                    </div>

                    <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="md:col-span-2 space-y-1.5">
                            <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">পূর্ণ নাম</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-600 transition-colors" size={18} />
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-white/50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-500 transition-all font-medium text-sm"
                                    placeholder="আপনার নাম"
                                />
                            </div>
                        </div>

                        <div className="md:col-span-2 space-y-1.5">
                            <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">ইমেইল এড্রেস</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-600 transition-colors" size={18} />
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-white/50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-500 transition-all font-medium text-sm"
                                    placeholder="example@mail.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">পাসওয়ার্ড</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-600 transition-colors" size={18} />
                                <input
                                    type="password"
                                    required
                                    className="w-full bg-white/50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-500 transition-all font-medium text-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">নিশ্চিত করুন</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-600 transition-colors" size={18} />
                                <input
                                    type="password"
                                    required
                                    className="w-full bg-white/50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-500 transition-all font-medium text-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="md:col-span-2 flex items-center gap-3 px-1 mt-2">
                            <input type="checkbox" required className="w-5 h-5 rounded border-slate-300 text-purple-600 focus:ring-purple-500/20" />
                            <p className="text-[10px] font-bold text-slate-600 leading-tight">
                                আমি শিক্ষাবাতায়ন এর <a href="#" className="text-purple-600 underline">শর্তাবলী</a> এবং <a href="#" className="text-purple-600 underline">গোপনীয়তা নীতি</a> মেনে নিচ্ছি।
                            </p>
                        </div>

                        <button type="submit" className="md:col-span-2 btn-premium btn-primary-gradient py-4 text-base mt-4 shadow-xl shadow-purple-100">
                            একাউন্ট তৈরি করুন
                            <ArrowRight size={18} />
                        </button>
                    </form>

                    <p className="text-center mt-8 text-sm font-bold text-slate-500">
                        ইতিমধ্যেই একাউন্ট আছে? <Link to="/login" className="text-purple-600 hover:text-purple-700 underline ml-1 font-black">লগইন করুন</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Signup;
