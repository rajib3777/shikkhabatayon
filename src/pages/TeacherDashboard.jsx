import React, { useState } from 'react';
import {
    Users, BookOpen, DollarSign, Video, Settings, Layout, Menu, X,
    ChevronRight, Calendar, Bell, Search, Plus, TrendingUp, MoreVertical, LogOut, PieChart as PieChartIcon,
    Play, Activity, Award, CheckCircle2, XCircle, Camera, Edit3, User, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { teacherStats } from '../data/mockData';

const TeacherDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const stats = [
        { label: 'মোট আয়', value: teacherStats.totalEarnings, trend: '+১২%', icon: <DollarSign size={20} />, color: 'bg-purple-100 text-purple-600' },
        { label: 'মোট শিক্ষার্থী', value: teacherStats.totalStudents, trend: '+৮%', icon: <Users size={20} />, color: 'bg-blue-100 text-blue-600' },
        { label: 'সক্রিয় ক্লাস', value: teacherStats.activeClasses, trend: '+৩', icon: <Video size={20} />, color: 'bg-cyan-100 text-cyan-601' },
    ];

    const chartData = [
        { name: 'জানু', income: 4000, students: 240 },
        { name: 'ফেব্রু', income: 7500, students: 480 },
        { name: 'মার্চ', income: 6200, students: 390 },
        { name: 'এপ্রিল', income: 9800, students: 750 },
        { name: 'মে', income: 12500, students: 1100 },
        { name: 'জুন', income: 11000, students: 1050 },
    ];

    const recentStudents = [
        { name: 'রাহিম ইসলাম', course: 'উচ্চতর গণিত', date: 'আজ' },
        { name: 'সাদিয়া রহমান', course: 'পদার্থবিজ্ঞান', date: 'গতকাল' },
        { name: 'ফাহিম আহমেদ', course: 'রসায়ন', date: '২ দিন আগে' },
        { name: 'নাসরিন সুলতানা', course: 'উচ্চতর গণিত', date: '৩ দিন আগে' }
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
                        { id: 'classes', label: 'আমার ক্লাস', icon: <Video size={20} /> },
                        { id: 'students', label: 'শিক্ষার্থীগণ', icon: <Users size={20} /> },
                        { id: 'earnings', label: 'আয় ও হিসাব', icon: <TrendingUp size={20} /> },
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
                                placeholder="শিক্ষার্থী বা ক্লাস সার্চ করুন..."
                                className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-2.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-500 transition-all font-medium text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all">
                            <Bell size={20} />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setActiveTab('settings')}>
                            <div className="text-right hidden sm:block">
                                <div className="text-sm font-black text-slate-900 leading-tight">জাহিদ হাসান</div>
                                <div className="text-[10px] font-bold text-purple-600 uppercase tracking-widest">সিনিয়র শিক্ষক</div>
                            </div>
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 border-2 border-white shadow-sm flex items-center justify-center text-white font-black overflow-hidden group-hover:scale-105 transition-transform">
                                <span className="text-lg">জ</span>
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
                                    <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 pointer-events-none">
                                        <img src="/assets/teacher_portal_preview_1773032162068.png" alt="Portal" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="relative z-10 max-w-xl space-y-4">
                                        <h2 className="text-3xl lg:text-4xl font-black leading-tight text-white">শুভ সকাল, <br /> জাহিদ সাহেব!</h2>
                                        <p className="text-slate-400 font-medium">আপনার আজকের প্রথম ক্লাস শুরু হবে ঠিক ১০:৩০ মিনিটে। প্রস্তুতি নিন!</p>
                                        <button className="btn-premium btn-cyan-gradient mt-4 text-sm px-6 py-3 border-0">
                                            <Plus size={18} className="inline mr-2" />
                                            নতুন পাঠ আপলোড করুন
                                        </button>
                                    </div>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {stats.map((stat, i) => (
                                        <div key={i} className="glass-card p-6 border-slate-100 flex items-center justify-between bg-white shadow-sm hover:shadow-md transition-shadow">
                                            <div className="space-y-2">
                                                <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">{stat.label}</p>
                                                <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
                                                <div className="flex items-center gap-1 text-[10px] font-black text-green-600">
                                                    <TrendingUp size={12} />
                                                    <span>{stat.trend} বৃদ্ধি</span>
                                                </div>
                                            </div>
                                            <div className={`${stat.color} p-4 rounded-xl shadow-inner`}>
                                                {stat.icon}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Charts Section */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div className="glass-card p-8 border-slate-100 bg-white shadow-sm">
                                        <div className="flex items-center justify-between mb-8">
                                            <h4 className="text-lg font-black text-slate-900">আয় এর তথ্য</h4>
                                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">বিগত ৬ মাস</div>
                                        </div>
                                        <div className="h-72">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <AreaChart data={chartData}>
                                                    <defs>
                                                        <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                                        </linearGradient>
                                                    </defs>
                                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                    <XAxis dataKey="name" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                                                    <YAxis fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                                                    <Tooltip
                                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                                                        itemStyle={{ fontWeight: 'black', fontSize: '12px' }}
                                                    />
                                                    <Area type="monotone" dataKey="income" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    <div className="glass-card p-8 border-slate-100 bg-white shadow-sm">
                                        <div className="flex items-center justify-between mb-8">
                                            <h4 className="text-lg font-black text-slate-900">শিক্ষার্থী বৃদ্ধি</h4>
                                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">বিগত ৬ মাস</div>
                                        </div>
                                        <div className="h-72">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={chartData}>
                                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                    <XAxis dataKey="name" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                                                    <YAxis fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                                                    <Tooltip
                                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                                                        cursor={{ fill: '#f8fafc' }}
                                                    />
                                                    <Bar dataKey="students" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={20} />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'classes' && (
                            <motion.div
                                key="classes"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="space-y-8"
                            >
                                <div className="flex justify-between flex-wrap gap-4 items-center">
                                    <h2 className="text-2xl font-black text-slate-800">আমার সকল ক্লাস</h2>
                                    <button className="btn-primary-gradient flex items-center gap-2 text-sm px-6 py-3 rounded-xl text-white font-black shadow-lg shadow-purple-200 hover:shadow-xl transition-all">
                                        <Plus size={18} /> নতুন কোর্স তৈরি করুন
                                    </button>
                                </div>

                                <div className="flex gap-4 border-b border-slate-200">
                                    {['সক্রিয় (১৪)', 'ড্রাফট (৩)', 'আর্কাইভ (২)'].map((tab, i) => (
                                        <button key={i} className={`pb-4 px-2 text-sm font-black border-b-2 transition-colors ${i === 0 ? 'text-purple-600 border-purple-600' : 'text-slate-400 border-transparent hover:text-slate-800'}`}>
                                            {tab}
                                        </button>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {[
                                        { title: 'উচ্চতর গণিত - অধ্যায় ২', students: 120, lessons: 12, rating: 4.8 },
                                        { title: 'পদার্থবিজ্ঞান - বলবিদ্যা', students: 85, lessons: 15, rating: 4.9 },
                                        { title: 'জৈব রসায়ন - বেসিক', students: 210, lessons: 8, rating: 4.7 },
                                        { title: 'উচ্চতর গণিত - ত্রিকোণমিতি', students: 150, lessons: 10, rating: 4.6 },
                                        { title: 'পদার্থবিজ্ঞান - স্থির তড়িৎ', students: 95, lessons: 14, rating: 4.8 },
                                        { title: 'রসায়ন - অম্ল ও ক্ষারক', students: 180, lessons: 9, rating: 4.9 },
                                    ].map((course, i) => (
                                        <div key={i} className="glass-card bg-white border-slate-100 overflow-hidden hover:shadow-lg hover:border-purple-200 transition-all group flex flex-col">
                                            <div className="h-40 bg-slate-100 relative group-hover:bg-purple-100 transition-colors">
                                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-purple-900/10 backdrop-blur-sm">
                                                    <button className="px-4 py-2 bg-white rounded-lg text-sm font-black flex items-center gap-2 shadow-lg text-purple-600 hover:scale-105 transition-transform">
                                                        <Edit3 size={16} /> এডিট করুন
                                                    </button>
                                                </div>
                                                <div className="absolute top-4 left-4 px-2.5 py-1 bg-white/90 backdrop-blur rounded text-[10px] font-black text-slate-700">
                                                    পাবলিশড
                                                </div>
                                            </div>
                                            <div className="p-6 flex-1 flex flex-col">
                                                <h3 className="text-lg font-black text-slate-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-1">{course.title}</h3>

                                                <div className="flex gap-4 mb-4 text-xs font-bold text-slate-500">
                                                    <span className="flex items-center gap-1"><Users size={14} /> {course.students}</span>
                                                    <span className="flex items-center gap-1"><BookOpen size={14} /> {course.lessons} লেসন</span>
                                                    <span className="flex items-center gap-1 text-orange-500"><BookOpen size={14} fill="currentColor" /> {course.rating}</span>
                                                </div>

                                                <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center">
                                                    <span className="text-[10px] font-black uppercase text-slate-400">সর্বশেষ আপডেট: ২ দিন আগে</span>
                                                    <button className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition-colors">
                                                        <MoreVertical size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'students' && (
                            <motion.div
                                key="students"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between flex-wrap gap-4 items-center">
                                    <h2 className="text-2xl font-black text-slate-800">শিক্ষার্থী ব্যবস্থাপনা</h2>
                                    <div className="flex gap-3">
                                        <button className="px-4 py-2 border border-slate-200 bg-white rounded-xl text-sm font-bold flex items-center gap-2">
                                            <Award size={16} /> ফলাফল তৈরি করুন
                                        </button>
                                        <button className="px-4 py-2 bg-purple-50 text-purple-600 rounded-xl text-sm font-bold flex items-center gap-2">
                                            <Users size={16} /> গ্রুপ তৈরি করুন
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                    <div className="glass-card p-6 bg-white border-slate-100 text-center">
                                        <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-3"><Users size={24} /></div>
                                        <h3 className="text-3xl font-black text-slate-800 mb-1">১,২৪৮</h3>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">মোট শিক্ষার্থী</p>
                                    </div>
                                    <div className="glass-card p-6 bg-white border-slate-100 text-center">
                                        <div className="w-12 h-12 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-3"><CheckCircle2 size={24} /></div>
                                        <h3 className="text-3xl font-black text-slate-800 mb-1">৯৮%</h3>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">গড় উপস্থিতি</p>
                                    </div>
                                    <div className="glass-card p-6 bg-white border-slate-100 text-center">
                                        <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-3"><AlertCircle size={24} /></div>
                                        <h3 className="text-3xl font-black text-slate-800 mb-1">৪২</h3>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">অ্যাসাইনমেন্ট পেন্ডিং</p>
                                    </div>
                                </div>

                                <div className="glass-card bg-white border-slate-100 overflow-hidden shadow-sm">
                                    <div className="p-6 border-b border-slate-100 flex justify-between items-center gap-4 flex-wrap">
                                        <div className="relative w-full max-w-sm">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                            <input type="text" placeholder="নাম বা আইডি দিয়ে খুঁজুন..." className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm font-medium outline-none focus:border-purple-500" />
                                        </div>
                                        <select className="bg-slate-50 border border-slate-200 rounded-lg py-2 px-4 text-sm font-bold text-slate-600 outline-none">
                                            <option>সকল কোর্স</option>
                                            <option>উচ্চতর গণিত</option>
                                            <option>পদার্থবিজ্ঞান</option>
                                        </select>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] text-slate-500 uppercase tracking-widest font-black">
                                                    <th className="py-4 px-6">শিক্ষার্থী</th>
                                                    <th className="py-4 px-6">এনরোলড কোর্স</th>
                                                    <th className="py-4 px-6">উপস্থিতি</th>
                                                    <th className="py-4 px-6">সর্বশেষ লগিন</th>
                                                    <th className="py-4 px-6 text-right">অ্যাকশন</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {recentStudents.map((usr, i) => (
                                                    <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                                                        <td className="py-4 px-6">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center text-purple-600 font-black">
                                                                    {usr.name.charAt(0)}
                                                                </div>
                                                                <div>
                                                                    <div className="font-bold text-sm text-slate-800">{usr.name}</div>
                                                                    <div className="text-[10px] text-slate-400 font-bold">আইডি: STU-{2024000 + i}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="py-4 px-6">
                                                            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">{usr.course}</span>
                                                        </td>
                                                        <td className="py-4 px-6">
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                                                    <div className="bg-green-500 h-full" style={{ width: `${Math.random() * 20 + 80}%` }}></div>
                                                                </div>
                                                                <span className="text-xs font-black text-slate-600">৯৫%</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-4 px-6 text-xs font-bold text-slate-400">{usr.date}</td>
                                                        <td className="py-4 px-6 text-right">
                                                            <button className="text-xs font-black text-purple-600 hover:underline">প্রোফাইল দেখুন</button>
                                                        </td>
                                                    </tr>
                                                ))}
                                                {/* More rows for demonstration */}
                                                <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                                                    <td className="py-4 px-6"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center text-blue-600 font-black">শ</div><div><div className="font-bold text-sm text-slate-800">শরিফ উদ্দীন</div><div className="text-[10px] text-slate-400 font-bold">আইডি: STU-2024045</div></div></div></td>
                                                    <td className="py-4 px-6"><span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">পদার্থবিজ্ঞান</span></td>
                                                    <td className="py-4 px-6"><div className="flex items-center gap-2"><div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden"><div className="bg-orange-500 h-full" style={{ width: '45%' }}></div></div><span className="text-xs font-black text-orange-600">৪৫%</span></div></td>
                                                    <td className="py-4 px-6 text-xs font-bold text-slate-400">৫ দিন আগে</td>
                                                    <td className="py-4 px-6 text-right"><button className="text-xs font-black text-purple-600 hover:underline">প্রোফাইল দেখুন</button></td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className="p-4 border-t border-slate-100 text-center">
                                        <button className="text-sm font-bold text-slate-500 hover:text-purple-600 transition-colors">আরও দেখুন</button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'earnings' && (
                            <motion.div
                                key="earnings"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="space-y-8"
                            >
                                <div className="flex justify-between flex-wrap gap-4 items-center">
                                    <h2 className="text-2xl font-black text-slate-800">আয় ও ট্রানজেকশন</h2>
                                    <button className="btn-primary-gradient flex items-center gap-2 text-sm px-6 py-3 rounded-xl text-white font-black shadow-lg">
                                        টাকা উত্তোলন করুন
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    <div className="glass-card p-8 bg-gradient-to-br from-slate-900 to-indigo-900 text-white border-0 shadow-2xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100px]"></div>
                                        <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-1">অ্যাভেইলেবল ব্যালেন্স</p>
                                        <h3 className="text-4xl font-black mb-6">৳ ২৫,৫০০</h3>
                                        <p className="text-sm text-indigo-100 font-medium mb-1 line-clamp-1">পরবর্তী পেমেন্ট ডেট: ১৫ জুন</p>
                                        <div className="flex gap-2">
                                            <span className="text-[10px] px-2 py-1 bg-white/10 rounded">ব্যাংক অ্যাকাউন্ট যুক্ত আছে</span>
                                        </div>
                                    </div>

                                    <div className="lg:col-span-2 glass-card p-8 bg-white border-slate-100 shadow-sm flex flex-col justify-center">
                                        <h4 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-widest border-l-4 border-green-500 pl-3">বিগত ৬ মাসের আয়</h4>
                                        <div className="h-40">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={chartData}>
                                                    <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                                    <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32} />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>

                                <div className="glass-card bg-white border-slate-100 shadow-sm">
                                    <div className="p-6 border-b border-slate-100">
                                        <h3 className="text-lg font-black text-slate-800">সাম্প্রতিক ট্রানজেকশন</h3>
                                    </div>
                                    <table className="w-full text-left">
                                        <tbody>
                                            {[
                                                { id: '#TRX-9821', desc: 'কোর্স সেল: উচ্চতর গণিত', amount: '+৳ ২,৫০০', date: '১২ জুন, ২০২৩', status: 'সম্পন্ন', type: 'in' },
                                                { id: '#TRX-9820', desc: 'ব্যাংক উইথড্রয়াল', amount: '-৳ ১৫,০০০', date: '১০ জুন, ২০২৩', status: 'প্রসেসিং', type: 'out' },
                                                { id: '#TRX-9819', desc: 'কোর্স সেল: পদার্থবিজ্ঞান', amount: '+৳ ১,৮০০', date: '০৮ জুন, ২০২৩', status: 'সম্পন্ন', type: 'in' },
                                            ].map((trx, i) => (
                                                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                                    <td className="p-4 px-6">
                                                        <div className="flex items-center gap-3">
                                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${trx.type === 'in' ? 'bg-green-50 text-green-500' : 'bg-orange-50 text-orange-500'}`}>
                                                                {trx.type === 'in' ? <TrendingUp size={16} /> : <Activity size={16} />}
                                                            </div>
                                                            <div>
                                                                <div className="font-bold text-sm text-slate-800">{trx.desc}</div>
                                                                <div className="text-[10px] uppercase font-bold text-slate-400">{trx.id} • {trx.date}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-4 px-6 text-right">
                                                        <div className={`font-black text-sm ${trx.type === 'in' ? 'text-green-600' : 'text-slate-800'}`}>{trx.amount}</div>
                                                        <div className="text-[10px] uppercase font-bold text-slate-400">{trx.status}</div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'settings' && (
                            <motion.div
                                key="settings"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="max-w-4xl mx-auto space-y-8"
                            >
                                <div className="glass-card bg-white border-slate-100 overflow-hidden shadow-sm">
                                    <div className="h-40 bg-gradient-to-r from-purple-600 to-indigo-600 relative">
                                        <button className="absolute bottom-4 right-4 p-2 bg-black/30 hover:bg-black/50 backdrop-blur-md rounded-lg text-white transition-colors">
                                            <Camera size={18} />
                                        </button>
                                    </div>
                                    <div className="px-8 pb-8 relative">
                                        <div className="flex justify-between items-end -mt-16 mb-8 relative z-10">
                                            <div className="relative group">
                                                <div className="w-32 h-32 rounded-2xl border-4 border-white overflow-hidden bg-white shadow-xl flex items-center justify-center text-4xl font-black text-purple-600">
                                                    জ
                                                </div>
                                                <button className="absolute bottom-2 right-2 p-2 bg-purple-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                                                    <Edit3 size={14} />
                                                </button>
                                            </div>
                                            <button className="px-6 py-2.5 btn-primary-gradient text-white rounded-xl text-sm font-black shadow-lg shadow-purple-200">প্রোফাইল আপডেট</button>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            <div className="space-y-6">
                                                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                                                    <User className="text-purple-600" /> ব্যক্তিগত তথ্যাবলী
                                                </h3>
                                                <div className="space-y-4">
                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">পূর্ণ নাম</label>
                                                        <input type="text" defaultValue="জাহিদ হাসান" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-purple-500 transition-colors" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">ইমেইল</label>
                                                        <input type="email" defaultValue="teacher@mail.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-purple-500 transition-colors" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">বিষয়</label>
                                                        <input type="text" defaultValue="উচ্চতর গণিত" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-purple-500 transition-colors" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">পাসওয়ার্ড</label>
                                                        <input type="password" defaultValue="12345678" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-purple-500 transition-colors" />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-6">
                                                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                                                    <Bell className="text-orange-500" /> নোটিফিকেশন ও পেমেন্ট
                                                </h3>
                                                <div className="space-y-4">
                                                    {[
                                                        { title: 'নতুন স্টুডেন্ট এনরোলমেন্ট', desc: 'যে কেউ আপনার কোর্সে ভর্তি হলে জানুন' },
                                                        { title: 'উইকলি পেমেন্ট সামারি', desc: 'সাপ্তাহিক আয় ইমেইলে পাঠিয়ে দেওয়া হবে' }
                                                    ].map((notif, i) => (
                                                        <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                                                            <div>
                                                                <p className="font-black text-slate-900 text-sm mb-1">{notif.title}</p>
                                                                <p className="text-xs font-bold text-slate-400">{notif.desc}</p>
                                                            </div>
                                                            <div className="w-10 h-5 bg-purple-600 rounded-full relative cursor-pointer shadow-inner">
                                                                <div className="w-4 h-4 rounded-full bg-white absolute right-0.5 top-0.5 shadow-sm"></div>
                                                            </div>
                                                        </div>
                                                    ))}

                                                    <div className="mt-8 p-6 bg-slate-50 border border-slate-200 rounded-xl">
                                                        <h4 className="font-black text-slate-900 mb-2">ব্যাংক অ্যাকাউন্ট যুক্ত করুন</h4>
                                                        <p className="text-xs font-bold text-slate-500 mb-4">আপনার উপার্জিত অর্থ উত্তোলনের জন্য ব্যাঙ্ক ডিটেইলস সেভ করুন।</p>
                                                        <button className="w-full py-2.5 bg-slate-900 text-white rounded-lg text-xs font-black uppercase tracking-widest hover:bg-slate-800">
                                                            অ্যাকাউন্ট যোগ করুন
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </section>
            </main>
        </div>
    );
};

export default TeacherDashboard;
