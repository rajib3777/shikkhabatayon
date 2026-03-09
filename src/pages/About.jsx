import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, Heart, Users, CheckCircle, BookOpen, Zap, Award } from 'lucide-react';

const About = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="pt-48 pb-32 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-orb bg-purple-600/10 w-[800px] h-[800px] -top-96 -left-96"></div>
                <div className="container-custom relative z-10 text-center max-w-4xl mx-auto space-y-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-cyan-400 font-black text-[10px] uppercase tracking-[0.4em]"
                    >
                        <BookOpen size={14} />
                        <span>আমাদের কথা</span>
                    </motion.div>
                    <h1 className="text-6xl lg:text-9xl font-black leading-tight">
                        শিক্ষাকে করছি <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">সহজ ও আনন্দময়।</span>
                    </h1>
                    <p className="text-xl lg:text-2xl text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto">
                        আমরা বিশ্বাস করি সঠিক শিক্ষা প্রতিটি শিশুর জন্মগত অধিকার। প্রযুক্তি আর মেধার সমন্বয়ে আমরা গড়ছি আগামীর সমৃদ্ধ বাংলাদেশ।
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-32 container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-10">
                        <h2 className="text-4xl lg:text-6xl font-black text-slate-900 leading-tight">সবার জন্য উন্নত <br /> ডিজিটাল শিক্ষা।</h2>
                        <p className="text-lg text-slate-500 font-medium leading-relaxed">
                            ৫ বছর আগে ছোট একটি স্বপ্ন নিয়ে আমাদের যাত্রা শুরু হয়েছিল। আজ আমরা বাংলাদেশের প্রতিটি প্রান্তে পৌঁছে গিয়েছি। আমাদের লক্ষ্য বাংলাদেশের শিক্ষা ব্যবস্থাকে সম্পূর্ণ ডিজিটাল এবং বিশ্বমানের করে গড়ে তোলা।
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {[
                                { title: 'আমাদের লক্ষ্য', desc: 'প্রতিটি শিক্ষার্থীর কাছে মানসম্মত শিক্ষা পৌঁছে দেয়া।', icon: <Target className="text-purple-600" /> },
                                { title: 'আমাদের ভিশন', desc: 'একটি স্মার্ট ও শিক্ষিত বাংলাদেশ গড়ে তোলা।', icon: <BookOpen className="text-cyan-500" /> }
                            ].map((item, i) => (
                                <div key={i} className="p-8 bg-[#FAF9FF] rounded-3xl space-y-4">
                                    <div className="w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center">{item.icon}</div>
                                    <h5 className="font-black text-slate-900 text-xl">{item.title}</h5>
                                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative">
                        <div className="relative z-10 p-4 bg-white rounded-[3rem] shadow-3xl border border-slate-50">
                            <img src="/assets/student_at_home_bd_1773032612447.png" alt="Mission" className="rounded-[2.5rem] w-full" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-32 bg-slate-50">
                <div className="container-custom">
                    <div className="text-center mb-24 space-y-6">
                        <h2 className="text-4xl lg:text-6xl font-black text-slate-900">আমাদের মূল বৈশিষ্ট্য।</h2>
                        <div className="w-24 h-2 bg-purple-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: 'স্বচ্ছতা', desc: 'আমরা প্রতিটি অভিভাবকের আস্থা রক্ষায় বদ্ধপরিকর।', icon: <ShieldCheck size={40} className="text-emerald-500" /> },
                            { title: 'ব্যতিক্রমী মান', desc: 'কোর্সের মান নিশ্চিত করতে আমাদের রয়েছে বিশেষজ্ঞ টিম।', icon: <Award size={40} className="text-purple-600" /> },
                            { title: 'সার্বক্ষণিক সাপোর্ট', desc: 'শিক্ষার্থীদের সাফল্যে আমরা ২৪/৭ পাশে আছি।', icon: <Users size={40} className="text-blue-500" /> }
                        ].map((value, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="glass-card p-12 bg-white border-white text-center space-y-6 rounded-[3rem]"
                            >
                                <div className="mx-auto w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6">
                                    {value.icon}
                                </div>
                                <h4 className="text-2xl font-black text-slate-900">{value.title}</h4>
                                <p className="text-base text-slate-500 font-medium leading-relaxed">{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
