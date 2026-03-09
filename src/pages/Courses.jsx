import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, BookOpen, Clock, ArrowRight, Play } from 'lucide-react';
import { featuredCourses } from '../data/mockData';

const Courses = () => {
    return (
        <div className="pt-32 pb-20 min-h-screen bg-[#FAF9FF]">
            <div className="container-custom">
                {/* Header */}
                <div className="mb-16 space-y-6 max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-purple-600 font-black text-[10px] uppercase tracking-widest"
                    >
                        <BookOpen size={14} />
                        <span>অফুরন্ত জ্ঞানভাণ্ডার</span>
                    </motion.div>
                    <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight">
                        আমাদের <span className="text-gradient-purple">কোর্সসমূহ।</span>
                    </h1>
                    <p className="text-xl text-slate-500 font-medium">
                        সেরা শিক্ষকদের সান্নিধ্যে আপনার পড়াশোনা শুরু করুন এখনই।
                    </p>
                </div>

                {/* Filters & Search */}
                <div className="flex flex-col lg:flex-row gap-6 mb-12">
                    <div className="flex-1 relative">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="আপনার পছন্দের কোর্সটি খুঁজুন..."
                            className="w-full bg-white border border-slate-100 rounded-2xl py-5 pl-14 pr-6 outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all font-bold text-sm shadow-sm"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 px-8 py-5 bg-white border border-slate-100 rounded-2xl text-slate-600 font-black text-sm shadow-sm hover:border-purple-200 transition-colors">
                            <Filter size={18} />
                            ফিল্টার
                        </button>
                    </div>
                </div>

                {/* Course Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {featuredCourses.map((course) => (
                        <motion.div
                            key={course.id}
                            whileHover={{ y: -12 }}
                            className="glass-card bg-white border-slate-100 overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2rem]"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={course.thumbnail}
                                    alt={course.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-6 left-6 bg-purple-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                                    {course.tag}
                                </div>
                            </div>
                            <div className="p-10 space-y-6">
                                <div className="flex items-center gap-4 text-xs font-black text-slate-400 uppercase tracking-widest">
                                    <div className="flex items-center gap-1.5 text-purple-600">
                                        <BookOpen size={14} />
                                        {course.lessons} লেসন
                                    </div>
                                    <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                                    <div className="flex items-center gap-1.5 text-blue-600">
                                        <Clock size={14} />
                                        {course.duration}
                                    </div>
                                </div>
                                <h4 className="text-2xl font-black text-slate-900 leading-tight h-16 line-clamp-2">{course.title}</h4>
                                <div className="flex items-center gap-4 py-2 border-y border-slate-50">
                                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center overflow-hidden border border-purple-100 font-black text-purple-600">
                                        {course.teacher[0]}
                                    </div>
                                    <span className="text-sm font-bold text-slate-600">{course.teacher}</span>
                                </div>
                                <div className="pt-4 flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-slate-400 line-through leading-none">{course.originalPrice}</span>
                                        <span className="text-3xl font-black text-slate-900 tracking-tighter">{course.price}</span>
                                    </div>
                                    <button className="btn-premium btn-primary-gradient px-8 py-3 rounded-2xl shadow-lg shadow-purple-100">
                                        এনরোল
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Courses;
