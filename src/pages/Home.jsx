import React, { useState } from 'react';
import {
    Users, GraduationCap, School, ArrowRight, Play, CheckCircle,
    BookOpen, ShieldCheck, Zap, ChevronDown, MessageSquare,
    Quote, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Send, HelpCircle,
    Globe, Laptop, Award, Layout, Book, Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { topTeachers, featuredCourses } from '../data/mockData';

const Home = () => {
    const [activeFaq, setActiveFaq] = useState(null);
    const [messageSent, setMessageSent] = useState(false);

    const testimonials = [
        { name: 'আরিফ আহমেদ', role: 'শিক্ষার্থী', text: 'এই প্ল্যাটফর্মের মাধ্যমে আমি আমার কঠিন বিষয়গুলো খুব সহজে বুঝতে পেরেছি। প্ল্যাটফর্মটি খুবই ইউজার ফ্রেন্ডলি।', rating: 5 },
        { name: 'নুসরাত জাহান', role: 'অভিভাবক', text: 'আমার মেয়ের পড়াশোনার উন্নতি দেখে আমি আনন্দিত। প্ল্যাটফর্মটি খুবই নিরাপদ এবং কার্যকর।', rating: 5 },
        { name: 'তামিম হোসেন', role: 'শিক্ষক', text: 'একজন শিক্ষক হিসেবে আমি এখানে খুব সহজেই আমার লেকচারগুলো শেয়ার করতে পারছি এবং শিক্ষার্থীদের অগ্রগতি ট্র্যাক করছি।', rating: 5 }
    ];

    const faqs = [
        { q: 'আমি কিভাবে শুরু করব?', a: 'প্রথমে একটি একাউন্ট তৈরি করুন, তারপর আপনার পছন্দের কোর্স বা শিক্ষক খুঁজে নিন এবং এনরোল করুন।' },
        { q: 'পেমেন্ট কি নিরাপদ?', a: 'হ্যাঁ, আমরা বাংলাদেশের সবচেয়ে নিরাপদ পেমেন্ট গেটওয়ে ব্যবহার করি যা আপনার তথ্য সুরক্ষিত রাখে।' },
        { q: 'লাইভ ক্লাস কি সংরক্ষণ করা থাকে?', a: 'হ্যাঁ, প্রতিটি লাইভ ক্লাসের পর তার রেকর্ডিং আপনার ড্যাশবোর্ড থেকে সুবিধামত সময়ে দেখে নিতে পারবেন।' },
        { q: 'কোচিং সেন্টার কি এখানে যুক্ত হতে পারে?', a: 'অবশ্যই! কোচিং সেন্টারগুলো তাদের সব শিক্ষক এবং শিক্ষার্থীদের নিয়ে এখানে একটি পূর্ণাঙ্গ ডিজিটাল ক্যাম্পাস পরিচালনা করতে পারে।' }
    ];

    const handleSendMessage = (e) => {
        e.preventDefault();
        setMessageSent(true);
        setTimeout(() => setMessageSent(false), 5000);
    };

    return (
        <div className="relative overflow-hidden bg-[#FAF9FF]">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/assets/bangladeshi_classroom_hero_1773032596120.png"
                        alt="Bangladeshi Classroom"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9FF] via-transparent to-slate-900/30"></div>
                </div>

                <div className="container-custom relative z-10 py-20">
                    <div className="max-w-4xl space-y-8 text-white">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-xs"
                        >
                            <BookOpen size={14} className="animate-pulse text-cyan-400" />
                            <span>বাংলাদেশের ১ নম্বর ডিজিটাল লার্নিং প্ল্যাটফর্ম</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-6xl lg:text-9xl font-black leading-[1.05]"
                        >
                            আপনার শিশুর ভবিষৎ <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-400">গড়ি একসাথে।</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl lg:text-2xl text-white/80 font-medium max-w-2xl leading-relaxed"
                        >
                            দক্ষ শিক্ষক, ইন্টারঅ্যাক্টিভ লাইভ ক্লাস এবং বিশ্বমানের শিক্ষাউপকরণের সমন্বয়ে আমরা পৌঁছে গেছি আপনার বাড়ির দোড়গোড়ায়।
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-wrap items-center gap-6 pt-6"
                        >
                            <button className="btn-premium btn-primary-gradient px-12 py-5 text-xl shadow-2xl shadow-purple-900/50">
                                আজই যোগ দিন
                                <ArrowRight size={24} />
                            </button>
                            <button className="btn-premium bg-white/10 backdrop-blur-md text-white border border-white/20 px-12 py-5 text-xl hover:bg-white/20">
                                <Play size={24} fill="currentColor" className="text-cyan-400" />
                                <span className="m-0 leading-none">ডেমো দেখুন</span>
                            </button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Featured Courses Section */}
            <section className="py-32 bg-white">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
                        <div className="space-y-4">
                            <motion.span
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                className="block mb-4 text-purple-600 font-black text-xs uppercase tracking-[0.3em]"
                            >
                                এক্সপ্লোর করুন
                            </motion.span>
                            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight">জনপ্রিয় কোর্সসমূহ</h2>
                            <p className="text-slate-500 text-lg font-medium">আপনার পড়াশোনাকে আরও সহজ করতে আমাদের সেরা কোর্সগুলো বেছে নিন।</p>
                        </div>
                        <button className="btn-premium bg-slate-50 text-purple-600 border border-slate-100 px-8 py-3 group">
                            সবগুলো কোর্স দেখুন
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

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
                                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                                        <button className="w-16 h-16 rounded-full bg-white text-purple-600 flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-500">
                                            <Play size={24} fill="currentColor" />
                                        </button>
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
                                    <h4 className="text-2xl font-black text-slate-900 leading-tight h-16 line-clamp-2 hover:text-purple-600 transition-colors cursor-pointer">{course.title}</h4>
                                    <div className="flex items-center gap-4 py-2 border-y border-slate-50">
                                        <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center overflow-hidden border border-purple-100">
                                            <img src={`https://ui-avatars.com/api/?name=${course.teacher}&background=random`} alt={course.teacher} />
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
            </section>

            {/* Our Journey Section (পথচলা) */}
            <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-orb bg-purple-600/10 w-[800px] h-[800px] -top-96 -right-96"></div>
                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-12">
                            <div className="space-y-6">
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    className="block mb-4 text-cyan-400 font-black text-xs uppercase tracking-[0.4em]"
                                >
                                    আমাদের পথচলা
                                </motion.span>
                                <h2 className="text-5xl lg:text-7xl font-black leading-tight">ডিজিটাল শিক্ষার <br /> নতুন দিগন্ত।</h2>
                                <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-xl">
                                    ৫ বছরেরও বেশি সময় ধরে আমরা বাংলাদেশের লক্ষ লক্ষ শিক্ষার্থীর স্বপ্ন পূরণে কাজ করে যাচ্ছি। আমাদের প্রযুক্তি এবং আপনার মেধা—গড়বে আগামীর বাংলাদেশ।
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-10">
                                {[
                                    { label: 'শিক্ষার্থীসন্তুষ্টি', value: '৫০,০০০+', icon: <Users className="text-cyan-400" /> },
                                    { label: 'দক্ষ মেন্টর', value: '৫০০+', icon: <GraduationCap className="text-purple-400" /> },
                                    { label: 'সফলতা হার', value: '৯৮%', icon: <Award className="text-yellow-400" /> },
                                    { label: 'অনলাইন কোর্স', value: '১,২০০+', icon: <BookOpen className="text-blue-400" /> }
                                ].map((stat, i) => (
                                    <div key={i} className="space-y-3">
                                        <div className="flex items-center gap-3">
                                            {stat.icon}
                                            <span className="text-4xl font-black tracking-tighter">{stat.value}</span>
                                        </div>
                                        <p className="text-sm font-black text-slate-500 uppercase tracking-widest">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative group">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="relative z-10 p-4 bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 shadow-3xl"
                            >
                                <img
                                    src="/assets/student_learning_feature_1773032146576.png"
                                    alt="Journey"
                                    className="rounded-[2.5rem] w-full shadow-2xl"
                                />
                                <div className="absolute -top-10 -left-10 bg-gradient-to-br from-cyan-400 to-blue-600 p-8 rounded-[2rem] shadow-2xl hidden md:block">
                                    <Zap size={40} className="text-white animate-pulse" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Shikkhabatayon Section - Storytelling */}
            <section className="py-32 relative bg-[#FAF9FF] overflow-hidden">
                <div className="container-custom">
                    <div className="flex flex-col lg:flex-row items-center gap-24">
                        <div className="flex-1 space-y-12">
                            <div className="space-y-6">
                                <h2 className="text-5xl lg:text-6xl font-black text-slate-900 leading-tight">কেন আমরাই সেরা?</h2>
                                <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-2xl">
                                    শিক্ষাবাতায়ন কেবল একটি ওয়েবসাইট নয়, এটি একটি পূর্ণাঙ্গ ডিজিটাল ক্যাম্পাস। এখানে শিক্ষার্থী সরাসরি শিক্ষকের সান্নিধ্য পায় এবং অভিভাবক তার সন্তানের অগ্রগতি পর্যবেক্ষণ করতে পারেন।
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                                {[
                                    { title: 'লাইভ ইন্টারঅ্যাক্টিভ ক্লাস', desc: 'শিক্ষকের সাথে সরাসরি প্রশ্ন-উত্তরের সুযোগ।', icon: <Zap className="text-orange-500" /> },
                                    { title: 'রেকর্ডেড লেকচার', desc: 'যেকোনো সময় পুনরায় দেখার সুবিধা।', icon: <Play className="text-purple-500" /> },
                                    { title: 'আধুনিক ড্যাশবোর্ড', desc: 'প্রগতি ট্র্যাক করার উন্নত ফিচার।', icon: <Layout className="text-blue-500" /> },
                                    { title: 'দক্ষ মেন্টরশিপ', desc: 'সেরা বিশ্ববিদ্যালয় থেকে আসা মেন্টরবৃন্দ।', icon: <GraduationCap className="text-cyan-500" /> }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="space-y-4 group p-6 rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-300"
                                    >
                                        <div className="w-16 h-16 rounded-[1.25rem] bg-white shadow-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white transition-all border border-slate-50">
                                            {item.icon}
                                        </div>
                                        <h5 className="font-black text-slate-900 text-xl">{item.title}</h5>
                                        <p className="text-sm font-medium text-slate-500 leading-relaxed">{item.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="relative z-10 p-4 bg-white rounded-[3rem] shadow-3xl shadow-indigo-100 border border-slate-100"
                            >
                                <img
                                    src="/assets/bangladeshi_parent_student_learning.png"
                                    alt="Parent and Student Learning"
                                    className="rounded-[2.5rem] w-full aspect-square object-cover"
                                />
                                <div className="absolute -bottom-10 -left-10 glass-card p-10 bg-white/95 shadow-3xl border-white max-w-[280px]">
                                    <div className="flex gap-1.5 mb-4">
                                        {[...Array(5)].map((_, i) => <BookOpen key={i} size={16} fill="currentColor" className="text-orange-400" />)}
                                    </div>
                                    <p className="text-base font-black text-slate-800 leading-relaxed">"আমার ছেলের পড়াশোনায় অনেক বড় পরিবর্তন এসেছে!"</p>
                                    <div className="flex items-center gap-3 mt-6">
                                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center font-black text-purple-600">ন</div>
                                        <div>
                                            <p className="text-xs font-black text-slate-900">নুসরাত জাহান</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase">অভিভাবক</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                            <div className="absolute -top-20 -right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>
                            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] -z-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Top Teachers Section */}
            <section className="py-32 bg-white">
                <div className="container-custom">
                    <div className="text-center mb-24 space-y-6">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="block mb-4 text-purple-600 font-black text-xs uppercase tracking-[0.4em]"
                        >
                            সেরা মেন্টরবৃন্দ
                        </motion.span>
                        <h2 className="text-5xl lg:text-6xl font-black text-slate-900">শীর্ষ স্থানীয় শিক্ষকবৃন্দের <br /> সান্নিধ্যে শিখুন।</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {topTeachers.map((teacher) => (
                            <motion.div
                                key={teacher.id}
                                whileHover={{ y: -10 }}
                                className="glass-card p-10 bg-[#FAF9FF] border-white/60 text-center space-y-8 hover:border-purple-200 shadow-xl transition-all duration-500 rounded-[2.5rem]"
                            >
                                <div className="relative mx-auto w-32 h-32">
                                    <div className="w-full h-full rounded-[2.5rem] bg-white border-2 border-white shadow-2xl overflow-hidden">
                                        <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 bg-white text-orange-500 p-2 rounded-2xl shadow-xl border border-slate-50 flex items-center gap-1.5 text-xs font-black">
                                        <BookOpen size={14} fill="currentColor" />
                                        {teacher.rating}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-xl font-black text-slate-900">{teacher.name}</h4>
                                    <p className="text-xs font-black text-purple-600 uppercase tracking-widest">{teacher.subject}</p>
                                </div>
                                <p className="text-sm text-slate-500 font-medium line-clamp-2 leading-relaxed h-10">
                                    {teacher.bio}
                                </p>
                                <div className="pt-6 border-t border-slate-200/50 flex items-center justify-between text-xs font-black uppercase tracking-widest">
                                    <div className="text-slate-400">শিক্ষার্থী: <span className="text-slate-900">{teacher.students}</span></div>
                                    <button className="text-purple-600 hover:scale-105 transition-transform">প্রোফাইল</button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Teacher Studio Showcase */}
            <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 to-slate-900"></div>
                <div className="container-custom relative z-10">
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-24">
                        <div className="flex-1 space-y-10">
                            <h2 className="text-5xl lg:text-7xl font-black leading-tight">শিক্ষকদের জন্য <br /> সর্বাধুনিক হাব।</h2>
                            <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-xl">
                                আপনি কি একজন আদর্শ শিক্ষক হতে চান? আমাদের প্ল্যাটফর্মে যুক্ত হয়ে পেয়ে যান আপনার নিজস্ব লার্নিং ম্যানেজমেন্ট সিস্টেম (LMS)। লেকচার আপলোড থেকে পেমেন্ট ম্যানেজমেন্ট—সবই হবে এক ক্লিকে।
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                {['প্রোফাইল কাস্টমাইজেশন', 'অটোমেটেড হাজিরা সিস্টেম', 'সহজ পেমেন্ট উইথড্রো', 'লাইভ ক্লাস টুলস'].map((point, i) => (
                                    <div key={i} className="flex items-center gap-3 font-black text-sm text-cyan-400/90">
                                        <CheckCircle size={20} className="text-cyan-400" />
                                        <span>{point}</span>
                                    </div>
                                ))}
                            </div>
                            <button className="btn-premium btn-cyan-gradient px-12 py-5 text-lg mt-8 shadow-2xl shadow-cyan-900/40">
                                শিক্ষক হিসেবে যোগ দিন
                            </button>
                        </div>
                        <div className="flex-1 relative group">
                            <div className="glass-card bg-white/5 border-white/10 p-5 overflow-hidden shadow-3xl rounded-[3rem]">
                                <img
                                    src="/assets/teacher_recording_bd_1773032627788.png"
                                    alt="Teacher Recording"
                                    className="rounded-[2.5rem] w-full group-hover:scale-105 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center animate-ping text-white">
                                        <div className="w-4 h-4 rounded-full bg-red-500"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-32 bg-[#FAF9FF] relative overflow-hidden">
                <div className="container-custom">
                    <div className="text-center mb-24 space-y-4">
                        <MessageSquare className="mx-auto text-purple-600 mb-6" size={56} />
                        <h2 className="text-5xl lg:text-6xl font-black text-slate-900 leading-tight">আমাদের সফলতার গল্প।</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -8 }}
                                className="glass-card p-12 bg-white border-white shadow-2xl relative rounded-[3rem]"
                            >
                                <Quote className="text-purple-100/50 absolute top-10 right-10" size={120} />
                                <div className="relative z-10">
                                    <div className="flex gap-1.5 mb-8">
                                        {[...Array(5)].map((_, i) => <BookOpen key={i} size={18} fill="currentColor" className="text-orange-400" />)}
                                    </div>
                                    <p className="text-slate-600 text-lg font-medium mb-10 leading-relaxed italic">"{t.text}"</p>
                                    <div className="flex items-center gap-4 pt-8 border-t border-slate-100">
                                        <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-purple-200">{t.name[0]}</div>
                                        <div>
                                            <h4 className="font-black text-slate-900 text-sm">{t.name}</h4>
                                            <p className="text-[10px] text-purple-600 uppercase font-black tracking-widest">{t.role}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-32 bg-white">
                <div className="container-custom max-w-5xl">
                    <div className="text-center mb-24 space-y-6">
                        <HelpCircle className="mx-auto text-purple-600" size={64} />
                        <h2 className="text-5xl lg:text-6xl font-black text-slate-900">সচরাচর জিজ্ঞাসা</h2>
                    </div>
                    <div className="space-y-6">
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                className={`rounded-[2rem] transition-all duration-300 border ${activeFaq === i ? 'bg-slate-900 border-slate-900 shadow-2xl' : 'bg-slate-50 border-slate-100'}`}
                            >
                                <button
                                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                                    className="w-full px-10 py-8 flex items-center justify-between text-left group"
                                >
                                    <span className={`text-xl font-black transition-colors ${activeFaq === i ? 'text-white' : 'text-slate-800 group-hover:text-purple-600'}`}>{faq.q}</span>
                                    <ChevronDown className={`transition-transform duration-500 ${activeFaq === i ? 'rotate-180 text-cyan-400' : 'text-slate-400 group-hover:text-purple-600'}`} size={28} />
                                </button>
                                <AnimatePresence>
                                    {activeFaq === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="px-10 pb-10 text-slate-400 text-lg font-medium border-t border-white/10 pt-6"
                                        >
                                            {faq.a}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Messaging/Contact Section */}
            <section className="py-32 bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-orb bg-purple-600/10 w-[1000px] h-[1000px] -bottom-96 -left-96"></div>
                <div className="container-custom max-w-6xl relative z-10 text-center">
                    <div className="space-y-12">
                        <h2 className="text-5xl lg:text-8xl font-black">শুরু হোক আপনার নতুন পথচলা।</h2>
                        <p className="text-slate-400 text-xl lg:text-2xl font-medium max-w-3xl mx-auto leading-relaxed">
                            ক্যারিয়ার বা পড়াশোনা নিয়ে যেকোনো প্রশ্ন থাকলে আমাদের মেইল করুন অথবা কল করুন। আমরা আছি আপনার পাশে।
                        </p>
                        <form onSubmit={handleSendMessage} className="max-w-3xl mx-auto bg-white/5 backdrop-blur-3xl p-10 lg:p-20 rounded-[4rem] border border-white/10 shadow-3xl text-left relative">
                            {messageSent && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center z-20 text-center p-10"
                                >
                                    <CheckCircle size={80} className="mb-8 text-cyan-400 animate-bounce" />
                                    <h3 className="text-4xl font-black">বার্তাতি সফলভাবে পাঠানো হয়েছে!</h3>
                                    <p className="font-bold opacity-60 mt-4 text-lg">খুব শীঘ্রই আমাদের একজন প্রতিনিধি আপনার সাথে মেইলে যোগাযোগ করবে।</p>
                                    <button onClick={() => setMessageSent(false)} className="mt-12 text-sm font-black uppercase tracking-[0.5em] underline underline-offset-8 opacity-40 hover:opacity-100 transition-opacity">আবার পাঠান</button>
                                </motion.div>
                            )}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">আপনার নাম</label>
                                    <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500/50 transition-all font-bold text-lg" placeholder="সজীব আহমেদ" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">ইমেইল এড্রেস</label>
                                    <input type="email" required className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500/50 transition-all font-bold text-lg" placeholder="example@mail.com" />
                                </div>
                            </div>
                            <div className="space-y-2 mb-12">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">আপনার বার্তাটি</label>
                                <textarea rows="4" required className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-6 outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500/50 transition-all font-bold text-lg resize-none" placeholder="পড়াশোনা সংক্রান্ত যেকোনো প্রশ্ন এখানে লিখুন..."></textarea>
                            </div>
                            <button type="submit" className="w-full btn-premium btn-primary-gradient py-6 text-xl font-black rounded-3xl shadow-3xl shadow-purple-900/40">
                                বার্তা পাঠান
                                <Send size={24} />
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
