import React from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, Users, Award, Mail, Phone, GraduationCap } from 'lucide-react';
import { topTeachers } from '../data/mockData';

const Teachers = () => {
    return (
        <div className="pt-32 pb-20 min-h-screen bg-[#FAF9FF]">
            <div className="container-custom">
                {/* Header */}
                <div className="mb-24 text-center space-y-6 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.3em]"
                    >
                        <BookOpen size={14} className="text-cyan-400" />
                        <span>শ্রেষ্ঠ মেন্টরবৃন্দ</span>
                    </motion.div>
                    <h1 className="text-5xl lg:text-8xl font-black text-slate-900 leading-tight">
                        দেশের দক্ষতম <span className="text-gradient-purple">শিক্ষকবৃন্দ।</span>
                    </h1>
                    <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
                        দেশের শ্রেষ্ঠ বিশ্ববিদ্যালয়ের অভিজ্ঞ শিক্ষকদের সান্নিধ্যে আপনার মেধা বিকাশের নতুন দিগন্ত উন্মোচন করুন।
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {topTeachers.map((teacher) => (
                        <motion.div
                            key={teacher.id}
                            whileHover={{ y: -15, scale: 1.02 }}
                            className="glass-card p-10 bg-white border-white/60 text-center space-y-8 hover:border-purple-200 shadow-xl transition-all duration-500 rounded-[3rem] group"
                        >
                            <div className="relative mx-auto w-40 h-40">
                                <div className="w-full h-full rounded-[3rem] bg-slate-100 border-4 border-white shadow-2xl overflow-hidden group-hover:rotate-6 transition-transform duration-500">
                                    <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="absolute -bottom-3 -right-3 bg-white text-orange-500 p-3 rounded-2xl shadow-xl border border-slate-50 flex items-center gap-1.5 text-sm font-black">
                                    <BookOpen size={16} fill="currentColor" />
                                    {teacher.rating}
                                </div>
                            </div>
                            <div className="space-y-3">
                                <h4 className="text-2xl font-black text-slate-900">{teacher.name}</h4>
                                <div className="inline-flex px-4 py-1.5 bg-purple-50 rounded-full text-xs font-black text-purple-600 uppercase tracking-widest">
                                    {teacher.subject}
                                </div>
                            </div>
                            <p className="text-sm text-slate-500 font-medium leading-relaxed">
                                {teacher.bio}
                            </p>
                            <div className="pt-8 border-t border-slate-100 flex items-center justify-between">
                                <div className="text-center">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">শিক্ষার্থী</p>
                                    <p className="text-lg font-black text-slate-900">{teacher.students}</p>
                                </div>
                                <button className="btn-premium bg-slate-900 text-white rounded-2xl px-6 py-2.5 text-xs">
                                    প্রোফাইল
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Teachers;
