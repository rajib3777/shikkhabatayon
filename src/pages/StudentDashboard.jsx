import React, { useState } from 'react';
import {
    Search, BookOpen, Clock, Star, Play, Menu, X,
    ChevronRight, Bell, User, Layout, Book, Heart, TrendingUp, BookOpen, Award,
    Settings, LogOut, Video, Activity, Target, Download, Edit3, Camera
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StudentDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const enrolledClasses = [
        { id: 1, title: 'বাংলা ৩য় অধ্যায় - গদ্য', teacher: 'জাহিদ হাসান', progress: 65, totalLessons: 12, completedLessons: 8, image: 'B', color: 'from-blue-500 to-cyan-400' },
        { id: 2, title: 'সাধারণ গণিত - বীজগণিত', teacher: 'ফারহানা ইয়াসমিন', progress: 30, totalLessons: 20, completedLessons: 6, image: 'M', color: 'from-purple-500 to-pink-500' },
        { id: 3, title: 'ইংরেজি সাহিত্য - কবিতা', teacher: 'সায়েম চৌধুরী', progress: 90, totalLessons: 10, completedLessons: 9, image: 'E', color: 'from-orange-400 to-red-500' },
    ];

    const upcomingLiveClasses = [
        { title: 'জীববিজ্ঞান - কোষ বিভাজন', teacher: 'ড. কামরুল', time: 'আজ, ৩:০০ PM', status: 'শীঘ্রই শুরু' },
        { title: 'উচ্চতর গণিত - ত্রিকোণমিতি', teacher: 'তাহমিনা চৌধুরী', time: 'আগামীকাল, সকাল ১০:০০', status: 'নির্ধারিত' }
    ];

    return (
        <div className="flex h-screen bg-[#FAF9FF] overflow-hidden">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}

            {/* Professional Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 lg:w-64 glass-main border-r border-slate-200 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-8 pb-12 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple-600 p-2 rounded-xl text-white">
                            <BookOpen size={20} />
                        </div>
                        <span className="text-xl font-black tracking-tighter text-slate-800">শিক্ষাবাতায়ন</span>
                    </div>
                    <button className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg" onClick={() => setIsSidebarOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                    {[
                        { id: 'overview', label: 'ওভারভিউ', icon: <Layout size={20} /> },
                        { id: 'courses', label: 'আমার কোর্সসমূহ', icon: <Book size={20} /> },
                        { id: 'live', label: 'লাইভ ক্লাস', icon: <Video size={20} /> },
                        { id: 'progress', label: 'প্রোগ্রেস রিপোর্ট', icon: <Activity size={20} /> },
                        { id: 'profile', label: 'আমার প্রোফাইল', icon: <User size={20} /> },
                        { id: 'settings', label: 'সেটিংস', icon: <Settings size={20} /> }
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setActiveTab(item.id);
                                setIsSidebarOpen(false);
                            }}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all text-sm ${activeTab === item.id
                                ? 'bg-purple-600 text-white shadow-lg shadow-purple-100'
                                : 'text-slate-500 hover:bg-slate-50'
                                }`}
                        >
                            {item.icon}
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="p-6 border-t border-slate-100">
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-xl mb-4 border border-purple-100">
                        <p className="text-[10px] font-black uppercase text-purple-600 mb-1">প্রো মেম্বারশিপ</p>
                        <p className="text-xs font-bold text-slate-600 mb-2">আনলিমিটেড কোর্স অ্যাক্সেস পেয়ে যান</p>
                        <button className="w-full py-2 bg-slate-900 text-white text-[10px] font-black rounded-lg uppercase tracking-widest">আপগ্রেড করুন</button>
                    </div>
                    <button className="w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:text-red-500 font-bold transition-colors text-sm">
                        <LogOut size={20} />
                        লগআউট
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="h-20 glass-main border-b border-slate-200 px-8 flex items-center justify-between z-10">
                    <div className="flex items-center gap-4 flex-1">
                        <button className="lg:hidden p-2 -ml-4 text-slate-600 hover:bg-slate-100 rounded-lg" onClick={() => setIsSidebarOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div className="relative w-full max-w-md hidden md:block">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="কোর্স, ভিডিও বা নোটস খুঁজুন..."
                                className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-500 transition-all font-medium text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 border border-orange-100 text-[10px] font-black uppercase tracking-widest hover:bg-orange-100 transition-colors">
                            <Award size={14} />
                            ৫৫০ পয়েন্ট
                        </button>
                        <button className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all">
                            <Bell size={20} />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setActiveTab('profile')}>
                            <div className="text-right hidden sm:block">
                                <div className="text-sm font-black text-slate-900 leading-tight">সুমনা আক্তার</div>
                                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">নবম শ্রেণি</div>
                            </div>
                            <div className="w-11 h-11 rounded-xl bg-purple-600 border-2 border-white shadow-sm flex items-center justify-center text-white font-black overflow-hidden group-hover:scale-105 transition-transform">
                                <img src={`https://i.pravatar.cc/150?img=43`} alt="Profile" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </header>

                <section className="flex-1 overflow-y-auto p-4 lg:p-8">
                    <AnimatePresence mode="wait">
                        {activeTab === 'overview' && (
                            <motion.div
                                key="overview"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-8"
                            >
                                {/* Welcome Banner */}
                                <div className="relative rounded-3xl overflow-hidden bg-slate-900 p-8 lg:p-12 text-white shadow-2xl">
                                    <div className="absolute top-0 right-0 w-1/3 h-full opacity-30 pointer-events-none">
                                        <div className="w-full h-full bg-gradient-to-bl from-purple-500 to-transparent"></div>
                                    </div>
                                    <div className="relative z-10 max-w-xl space-y-4">
                                        <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest mb-4">
                                            <BookOpen size={16} className="animate-pulse" />
                                            আজকের লক্ষ্য
                                        </div>
                                        <h2 className="text-3xl lg:text-4xl font-black leading-tight text-white">
                                            স্বাগতম সুমনা! <br />
                                            <span className="text-purple-300">আজকে কী শিখতে চাও?</span>
                                        </h2>
                                        <p className="text-slate-400 font-medium">তোমার ২ টি অ্যাসাইনমেন্ট বাকি আছে এবং ১ টি লাইভ ক্লাস কিছুক্ষণের মধ্যেই শুরু হবে।</p>
                                        <div className="flex gap-4 mt-6">
                                            <button className="btn-premium btn-primary-gradient px-8 py-3 text-sm flex items-center gap-2">
                                                <Play size={16} fill="currentColor" /> ক্লাস শুরু করো
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                                    {/* Left Column - Progress */}
                                    <div className="xl:col-span-2 space-y-8">
                                        <div>
                                            <div className="flex items-center justify-between mb-6">
                                                <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                                                    <Target className="text-purple-600" />
                                                    চলমান কোর্সসমূহ
                                                </h3>
                                                <button onClick={() => setActiveTab('courses')} className="text-xs font-black text-purple-600 hover:underline">সব দেখ</button>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                {enrolledClasses.map((item) => (
                                                    <div key={item.id} className="glass-card p-5 bg-white border-slate-100 hover:border-purple-200 transition-all hover:shadow-lg group cursor-pointer">
                                                        <div className="flex justify-between items-start mb-4">
                                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-black text-xl shadow-md`}>
                                                                {item.image}
                                                            </div>
                                                            <span className="px-2.5 py-1 bg-slate-50 rounded-lg text-[10px] font-black text-slate-500 uppercase">
                                                                {item.completedLessons}/{item.totalLessons} পাঠ
                                                            </span>
                                                        </div>
                                                        <h4 className="text-base font-black text-slate-900 mb-1 group-hover:text-purple-600 transition-colors line-clamp-1">{item.title}</h4>
                                                        <p className="text-xs font-bold text-slate-500 mb-5">{item.teacher}</p>

                                                        <div className="space-y-2">
                                                            <div className="flex justify-between text-[10px] font-black uppercase">
                                                                <span className="text-slate-400">অগ্রগতি</span>
                                                                <span className="text-purple-600">{item.progress}%</span>
                                                            </div>
                                                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                                                <motion.div
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: `${item.progress}%` }}
                                                                    transition={{ duration: 1, ease: "easeOut" }}
                                                                    className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Activity Stats */}
                                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                            {[
                                                { label: 'মোট শেখার সময়', val: '১২৫ ঘণ্টা', icon: <Clock size={20} className="text-blue-500" />, bg: 'bg-blue-50' },
                                                { label: 'কুইজ স্কোর', val: '৯২%', icon: <Award size={20} className="text-purple-500" />, bg: 'bg-purple-50' },
                                                { label: 'অ্যাসাইনমেন্ট', val: '১৪/১৫', icon: <BookOpen size={20} className="text-orange-500" />, bg: 'bg-orange-50' },
                                                { label: 'উপস্থিতি', val: '৯৮%', icon: <User size={20} className="text-green-500" />, bg: 'bg-green-50' },
                                            ].map((stat, i) => (
                                                <div key={i} className="glass-card p-4 bg-white border-slate-100 flex flex-col justify-center items-center text-center">
                                                    <div className={`w-10 h-10 rounded-full ${stat.bg} flex items-center justify-center mb-3`}>
                                                        {stat.icon}
                                                    </div>
                                                    <h4 className="text-xl font-black text-slate-900 mb-1">{stat.val}</h4>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Right Column */}
                                    <div className="space-y-6">
                                        <div className="glass-card p-6 bg-white border-slate-100 shadow-sm">
                                            <h3 className="text-sm font-black text-slate-900 mb-6 flex items-center gap-2 uppercase tracking-widest border-l-4 border-red-500 pl-3">
                                                <Video size={16} className="text-red-500" />
                                                লাইভ ক্লাস শিডিউল
                                            </h3>
                                            <div className="space-y-4">
                                                {upcomingLiveClasses.map((cls, i) => (
                                                    <div key={i} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-purple-200 transition-all cursor-pointer group">
                                                        <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm group-hover:border-purple-300">
                                                            <Play size={14} className="text-purple-600 ml-1" />
                                                        </div>
                                                        <div>
                                                            <h4 className="text-sm font-black text-slate-900 mb-1 line-clamp-1 group-hover:text-purple-600">{cls.title}</h4>
                                                            <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
                                                                <span>{cls.teacher}</span>
                                                                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                                                <span className={i === 0 ? 'text-orange-500' : ''}>{cls.time}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <button className="w-full mt-4 py-3 bg-purple-50 text-purple-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-purple-100 transition-colors">সম্পূর্ণ রুটিন</button>
                                        </div>

                                        <div className="glass-card p-6 bg-gradient-to-br from-indigo-600 to-purple-800 text-white border-0">
                                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-yellow-400 mb-4">
                                                <Award size={24} />
                                            </div>
                                            <h3 className="text-lg font-black mb-2">সপ্তাহের সেরা শিক্ষার্থী!</h3>
                                            <p className="text-sm text-purple-200 font-medium mb-4">গত সপ্তাহের পারফরম্যান্সের ভিত্তিতে তুমি সেরা ৫% এ আছো। চালিয়ে যাও!</p>
                                            <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white hover:text-cyan-400 transition-colors">
                                                সার্টিফিকেট দেখ <ChevronRight size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'profile' && (
                            <motion.div
                                key="profile"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="max-w-4xl mx-auto space-y-8"
                            >
                                <div className="glass-card bg-white border-slate-100 overflow-hidden shadow-sm">
                                    <div className="h-40 bg-gradient-to-r from-purple-600 to-cyan-500 relative">
                                        <button className="absolute bottom-4 right-4 p-2 bg-black/30 hover:bg-black/50 backdrop-blur-md rounded-lg text-white transition-colors">
                                            <Camera size={18} />
                                        </button>
                                    </div>
                                    <div className="px-8 pb-8 relative">
                                        <div className="flex justify-between items-end -mt-16 mb-8 relative z-10">
                                            <div className="relative group">
                                                <div className="w-32 h-32 rounded-2xl border-4 border-white overflow-hidden bg-slate-100 shadow-xl">
                                                    <img src="https://i.pravatar.cc/150?img=43" alt="Profile" className="w-full h-full object-cover" />
                                                </div>
                                                <button className="absolute bottom-2 right-2 p-2 bg-purple-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                                                    <Edit3 size={14} />
                                                </button>
                                            </div>
                                            <div className="flex gap-3">
                                                <button className="px-6 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-black hover:bg-slate-200 transition-colors">পাবলিক ভিউ</button>
                                                <button className="px-6 py-2.5 btn-primary-gradient text-white rounded-xl text-sm font-black shadow-lg shadow-purple-200">প্রোফাইল আপডেট</button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                                            <div className="md:col-span-1 space-y-6 border-r border-slate-100 pr-6">
                                                <div>
                                                    <h2 className="text-2xl font-black text-slate-900 mb-1">সুমনা আক্তার</h2>
                                                    <p className="text-slate-500 font-bold text-sm mb-4">নবম শ্রেণি, বিজ্ঞান বিভাগ</p>
                                                    <p className="text-sm font-medium text-slate-600 leading-relaxed border-l-2 border-purple-200 pl-3">
                                                        আমি বিজ্ঞান নিয়ে পড়তে ভালোবাসি এবং ভবিষ্যতে একজন ইঞ্জিনিয়ার হতে চাই। মহাকাশ বিজ্ঞান আমার প্রিয় বিষয়।
                                                    </p>
                                                </div>
                                                <div className="space-y-4 pt-6 border-t border-slate-100">
                                                    <div className="flex justify-between">
                                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">স্কুল</span>
                                                        <span className="text-xs font-black text-slate-900">ভিকারুননিসা নূন</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">ভর্তি</span>
                                                        <span className="text-xs font-black text-slate-900">জানুয়ারি, ২০২৪</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">ঠিকানা</span>
                                                        <span className="text-xs font-black text-slate-900">ঢাকা, বাংলাদেশ</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="md:col-span-2 space-y-8">
                                                <div className="space-y-6">
                                                    <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                                                        <User className="text-purple-600" /> ব্যক্তিগত তথ্যাবলী
                                                    </h3>
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                        <div className="space-y-2">
                                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">পূর্ণ নাম</label>
                                                            <input type="text" defaultValue="সুমনা আক্তার" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-purple-500 transition-colors" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">ইমেইল</label>
                                                            <input type="email" defaultValue="student@mail.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-purple-500 transition-colors" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">ফোন নম্বর</label>
                                                            <input type="tel" defaultValue="+880 1712 345678" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-purple-500 transition-colors" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">পাসওয়ার্ড</label>
                                                            <input type="password" defaultValue="12345678" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-purple-500 transition-colors" />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-6 pt-6 border-t border-slate-100">
                                                    <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                                                        <Bell className="text-orange-500" /> নোটিফিকেশন সেটিংস
                                                    </h3>
                                                    <div className="space-y-4">
                                                        {[
                                                            { title: 'লাইভ ক্লাস রিমাইন্ডার', desc: 'ক্লাস শুরুর ৩০ মিনিট আগে অ্যালার্ট পান' },
                                                            { title: 'অ্যাসাইনমেন্ট ডেডলাইন', desc: 'সাবমিশনের শেষ সময়ের আগে নোটিফিকেশন' },
                                                            { title: 'নতুন কোর্স আপডেট', desc: 'পছন্দের বিষয়ের নতুন কোর্স আসলে জানুন' }
                                                        ].map((notif, i) => (
                                                            <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white">
                                                                <div>
                                                                    <p className="font-black text-slate-900 text-sm mb-1">{notif.title}</p>
                                                                    <p className="text-xs font-bold text-slate-400">{notif.desc}</p>
                                                                </div>
                                                                <div className="w-10 h-5 bg-purple-600 rounded-full relative cursor-pointer shadow-inner">
                                                                    <div className="w-4 h-4 rounded-full bg-white absolute right-0.5 top-0.5 shadow-sm"></div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Placeholder for other tabs to prevent empty screens */}
                        {['courses', 'live', 'progress', 'settings'].includes(activeTab) && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-[60vh] flex flex-col items-center justify-center p-8 text-center"
                            >
                                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-300">
                                    {activeTab === 'courses' && <Book size={40} />}
                                    {activeTab === 'live' && <Video size={40} />}
                                    {activeTab === 'progress' && <Activity size={40} />}
                                    {activeTab === 'settings' && <Settings size={40} />}
                                </div>
                                <h2 className="text-2xl font-black text-slate-800 mb-2">এই সেকশনে কাজ চলছে...</h2>
                                <p className="text-slate-500 font-medium max-w-sm">আমরা এই পৃষ্ঠাটির উন্নয়ন করছি। দ্রুতই নতুন ফিচার নিয়ে এই সেকশনটি লাইভ করা হবে।</p>
                                <button onClick={() => setActiveTab('overview')} className="mt-6 px-6 py-2 bg-purple-100 text-purple-600 font-black rounded-lg text-sm">ড্যাশবোর্ডে ফিরে যান</button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </section>
            </main>
        </div>
    );
};

export default StudentDashboard;

