import React, { useState } from 'react';
import {
    Users, DollarSign, PieChart as PieChartIcon, Activity,
    ArrowUpRight, ArrowDownRight, MoreHorizontal, Search, Bell, Filter, Download,
    Layout, Shield, Globe, Settings, LogOut, ChevronRight, UserPlus,
    CheckCircle2, AlertCircle, Edit3, Trash2, Menu, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const stats = [
        { label: 'মোট রেভিনিউ', value: '৳ ১,৮৪,০০০', trend: '+১২.৫%', up: true, icon: <DollarSign size={20} /> },
        { label: 'সক্রিয় ভোক্তা', value: '২৪,৫০০', trend: '+১৮.২%', up: true, icon: <Users size={20} /> },
        { label: 'ট্রানজেকশন', value: '৮,২০০', trend: '-৪.৫%', up: false, icon: <Activity size={20} /> },
        { label: 'রেজিস্ট্রেশন', value: '৯৫+', trend: '+৫.২%', up: true, icon: <UserPlus size={20} /> },
    ];

    const chartData = [
        { name: 'সপ্তাহ ১', value: 4000 },
        { name: 'সপ্তাহ ২', value: 7500 },
        { name: 'সপ্তাহ ৩', value: 6200 },
        { name: 'সপ্তাহ ৪', value: 9800 },
        { name: 'সপ্তাহ ৫', value: 11000 },
        { name: 'সপ্তাহ ৬', value: 13500 },
    ];

    const RecentTransactions = [
        { id: '#TRX-9482', user: 'আরিয়ান রহমান', amount: '৳ ১,৫০০', status: 'সফল', date: '১২ মার্চ, ২০২৬', type: 'in' },
        { id: '#TRX-9483', user: 'তাহিয়া কবির', amount: '৳ ২,০০০', status: 'সফল', date: '১২ মার্চ, ২০২৬', type: 'in' },
        { id: '#TRX-9484', user: 'মাহমুদ আলম', amount: '৳ ৫০০', status: 'পেন্ডিং', date: '১১ মার্চ, ২০২৬', type: 'in' },
        { id: '#TRX-9485', user: 'ফারিয়া ইসলাম', amount: '৳ ৩,০০০', status: 'ব্যর্থ', date: '১১ মার্চ, ২০২৬', type: 'out' },
        { id: '#TRX-9486', user: 'জাহিদ হাসান (শিক্ষক)', amount: '৳ ১৫,০০০', status: 'সফল', date: '১০ মার্চ, ২০২৬', type: 'out' }
    ];

    const allUsersList = [
        { name: 'জাহিদ হাসান', role: 'শিক্ষক', status: 'Active', joined: 'Jan 2024' },
        { name: 'রাহিম ইসলাম', role: 'শিক্ষার্থী', status: 'Active', joined: 'Feb 2024' },
        { name: 'সাদিয়া রহমান', role: 'শিক্ষার্থী', status: 'Inactive', joined: 'Mar 2024' },
        { name: 'ফাহিম আহমেদ', role: 'শিক্ষার্থী', status: 'Active', joined: 'April 2024' },
        { name: 'আরিফ হোসেন', role: 'শিক্ষক', status: 'Pending', joined: 'May 2024' }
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

            {/* Sidebar Command Center */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 lg:w-64 bg-slate-900 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-8 pb-12 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple-600 p-2 rounded-xl text-white">
                            <Shield size={20} />
                        </div>
                        <span className="text-xl font-black tracking-tighter text-white">কন্ট্রোল প্যানেল</span>
                    </div>
                    <button className="lg:hidden p-2 text-slate-400 hover:bg-white/10 rounded-lg" onClick={() => setIsSidebarOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                    {[
                        { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: <Layout size={18} /> },
                        { id: 'users', label: 'ইউজার ম্যানেজমেন্ট', icon: <Users size={18} /> },
                        { id: 'transactions', label: 'আর্থিক লেনদেন', icon: <Globe size={18} /> },
                        { id: 'settings', label: 'সিস্টেম সেটিংস', icon: <Settings size={18} /> }
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setActiveTab(item.id);
                                setIsSidebarOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all text-sm ${activeTab === item.id
                                ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40'
                                : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                        >
                            <div className="flex items-center gap-4">
                                {item.icon}
                                {item.label}
                            </div>
                            <ChevronRight size={14} className={activeTab === item.id ? 'opacity-100' : 'opacity-0'} />
                        </button>
                    ))}
                </nav>

                <div className="p-6 border-t border-white/5 space-y-4">
                    <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-3 hover:bg-white/10 transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-full bg-cyan-500 overflow-hidden text-center text-white flex items-center justify-center font-black">A</div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-black text-white truncate">সুপার এডমিন</p>
                            <p className="text-[8px] font-bold text-slate-500 truncate">admin@batayon.com</p>
                        </div>
                        <LogOut size={14} className="text-slate-500 hover:text-white" />
                    </div>
                </div>
            </aside>

            {/* Content Area */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="h-20 bg-white border-b border-slate-100 px-4 sm:px-8 flex items-center justify-between z-10 shadow-sm">
                    <div className="flex items-center gap-2 sm:gap-4">
                        <button className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg" onClick={() => setIsSidebarOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-3">
                            <span className="hidden sm:inline">প্ল্যাটফর্ম স্ট্যাটাস</span>
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse hidden sm:inline-block"></span>
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative w-64 hidden sm:block">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input type="text" placeholder="সার্চ প্যানেল..." className="w-full bg-slate-50 rounded-xl py-2 pl-10 pr-4 text-xs font-bold outline-none focus:ring-1 focus:ring-purple-500/20" />
                        </div>
                        <button className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all">
                            <Bell size={18} />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-black shadow-lg shadow-slate-200 hover:scale-105 transition-transform">
                            <Download size={14} />
                            রিপোর্ট
                        </button>
                    </div>
                </header>

                <section className="flex-1 overflow-y-auto p-4 lg:p-8">
                    <AnimatePresence mode="wait">
                        {activeTab === 'dashboard' && (
                            <motion.div
                                key="dashboard"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-8"
                            >
                                {/* Stats Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {stats.map((stat, i) => (
                                        <div key={i} className="glass-card p-6 border-slate-100 bg-white hover:border-purple-200 shadow-sm transition-colors cursor-default">
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-900 flex items-center justify-center font-black">
                                                    {stat.icon}
                                                </div>
                                                <div className={`flex items-center gap-1 text-[10px] font-black ${stat.up ? 'text-green-600' : 'text-red-600'}`}>
                                                    {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                                    {stat.trend}
                                                </div>
                                            </div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-loose">{stat.label}</p>
                                            <h3 className="text-xl font-black text-slate-900">{stat.value}</h3>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                                    {/* System Growth Area Chart */}
                                    <div className="xl:col-span-2 glass-card border-slate-100 bg-white overflow-hidden shadow-sm p-8">
                                        <div className="flex items-center justify-between mb-8">
                                            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">সিস্টেম গ্রোথ</h4>
                                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">বিগত ৬ সপ্তাহ</div>
                                        </div>
                                        <div className="h-64">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <AreaChart data={chartData}>
                                                    <defs>
                                                        <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                                        </linearGradient>
                                                    </defs>
                                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                    <XAxis dataKey="name" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                                                    <YAxis fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                                                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                                                    <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorGrowth)" />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    {/* Revenue Distribution */}
                                    <div className="glass-card p-8 border-slate-100 bg-white shadow-sm flex flex-col">
                                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-10">আয়ের উৎস</h4>
                                        <div className="flex-1 h-64 min-h-[200px]">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie data={[{ name: 'শিক্ষক ফি (৪৫%)', value: 450 }, { name: 'কোর্স সেলস (৩৫%)', value: 350 }, { name: 'অন্যান্য (২০%)', value: 200 }]} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                                        <Cell fill="#8b5cf6" />
                                                        <Cell fill="#0ea5e9" />
                                                        <Cell fill="#22d3ee" />
                                                    </Pie>
                                                    <Tooltip />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                        <div className="space-y-4 pt-6 border-t border-slate-50">
                                            {[
                                                { label: 'শিক্ষক ফি', color: 'bg-purple-600', val: '৪৫%' },
                                                { label: 'কোর্স সেলস', color: 'bg-blue-500', val: '৩৫%' },
                                                { label: 'অন্যান্য', color: 'bg-cyan-400', val: '২০%' }
                                            ].map((item, i) => (
                                                <div key={i} className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <div className={`w-2 h-2 rounded-full ${item.color}`} />
                                                        <span className="text-[10px] font-black text-slate-500">{item.label}</span>
                                                    </div>
                                                    <span className="text-xs font-black text-slate-900">{item.val}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'users' && (
                            <motion.div
                                key="users"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                                    <h2 className="text-xl font-black text-slate-800">ইউজার ম্যানেজমেন্ট</h2>
                                    <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg">
                                        <UserPlus size={16} /> নতুন ইউজার
                                    </button>
                                </div>

                                <div className="glass-card bg-white border-slate-100 shadow-sm overflow-hidden">
                                    <div className="p-4 border-b border-slate-100 flex gap-4">
                                        <div className="relative flex-1">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                            <input type="text" placeholder="ইউজার খুঁজুন..." className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm font-medium outline-none focus:border-purple-500" />
                                        </div>
                                        <select className="bg-slate-50 border border-slate-200 rounded-lg py-2 px-4 text-sm font-bold text-slate-600 outline-none">
                                            <option>All Roles</option>
                                            <option>শিক্ষক</option>
                                            <option>শিক্ষার্থী</option>
                                        </select>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-slate-50 text-[10px] text-slate-500 uppercase tracking-widest font-black border-b border-slate-200">
                                                    <th className="py-4 px-6">নাম</th>
                                                    <th className="py-4 px-6">রোল</th>
                                                    <th className="py-4 px-6">স্ট্যাটাস</th>
                                                    <th className="py-4 px-6">জয়েন ডেট</th>
                                                    <th className="py-4 px-6 text-right">অ্যাকশন</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {allUsersList.map((u, i) => (
                                                    <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                                        <td className="py-4 px-6">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex justify-center items-center font-black">
                                                                    {u.name.charAt(0)}
                                                                </div>
                                                                <span className="font-bold text-sm text-slate-800">{u.name}</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-4 px-6">
                                                            <span className={`px-3 py-1 text-xs font-bold rounded-full ${u.role === 'শিক্ষক' ? 'bg-indigo-50 text-indigo-600' : 'bg-cyan-50 text-cyan-600'}`}>
                                                                {u.role}
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-6">
                                                            <span className={`px-2 py-1 text-[10px] font-black uppercase rounded ${u.status === 'Active' ? 'bg-green-100 text-green-700' : u.status === 'Inactive' ? 'bg-slate-100 text-slate-600' : 'bg-orange-100 text-orange-600'}`}>
                                                                {u.status}
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-6 text-xs font-bold text-slate-500">{u.joined}</td>
                                                        <td className="py-4 px-6 text-right">
                                                            <div className="flex items-center justify-end gap-2">
                                                                <button className="p-1.5 text-blue-500 hover:bg-blue-50 rounded"><Edit3 size={14} /></button>
                                                                <button className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'transactions' && (
                            <motion.div
                                key="transactions"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                <div className="glass-card border-slate-100 bg-white overflow-hidden shadow-sm">
                                    <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                                        <h4 className="text-lg font-black text-slate-900">সকল লেনদেন সমূহ</h4>
                                        <button className="p-2 bg-slate-50 hover:bg-slate-100 rounded-lg flex items-center gap-2 text-xs font-bold text-slate-600">
                                            <Filter size={14} /> ফিল্টার
                                        </button>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead className="bg-slate-50/50">
                                                <tr>
                                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">ইউজার</th>
                                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">পরিমাণ</th>
                                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">স্ট্যাটাস</th>
                                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">তারিখ</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-50">
                                                {RecentTransactions.map((trx, i) => (
                                                    <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                                        <td className="px-6 py-4 font-black text-xs text-slate-900 border-l-4 border-transparent hover:border-purple-500">
                                                            {trx.user}
                                                            <div className="text-[10px] text-slate-400 font-bold">{trx.id}</div>
                                                        </td>
                                                        <td className={`px-6 py-4 font-bold text-xs ${trx.type === 'in' ? 'text-green-600' : 'text-slate-700'}`}>
                                                            {trx.type === 'in' ? '+' : '-'}{trx.amount}
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <span className={`px-2 py-1 flex w-fit items-center gap-1 rounded-md text-[9px] font-black uppercase ${trx.status === 'সফল' ? 'bg-green-50 text-green-600' : trx.status === 'পেন্ডিং' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'}`}>
                                                                {trx.status === 'সফল' && <CheckCircle2 size={10} />}
                                                                {trx.status === 'ব্যর্থ' && <AlertCircle size={10} />}
                                                                {trx.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 font-bold text-[10px] text-slate-400">{trx.date}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'settings' && (
                            <motion.div
                                key="settings"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="max-w-3xl mx-auto glass-card bg-white border-slate-100 p-8 shadow-sm space-y-8"
                            >
                                <h2 className="text-2xl font-black text-slate-900 border-b border-slate-100 pb-4">প্ল্যাটফর্ম সেটিংস</h2>

                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">প্লাটফর্মের নাম</label>
                                        <input type="text" defaultValue="শিক্ষাবাতায়ন" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl text-sm font-bold text-slate-800 outline-none focus:border-purple-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">সাপোর্ট ইমেইল</label>
                                        <input type="email" defaultValue="support@shikkhabatayon.com" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl text-sm font-bold text-slate-800 outline-none focus:border-purple-500" />
                                    </div>
                                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                                        <div>
                                            <p className="font-bold text-sm text-slate-800">মেইনটেন্যান্স মোড</p>
                                            <p className="text-xs text-slate-500 font-medium">ওয়েবসাইটে সাধারণ ইউজারদের প্রবেশ বন্ধ রাখুন হালনাগাদের জন্য।</p>
                                        </div>
                                        <div className="w-10 h-5 bg-slate-300 rounded-full relative cursor-pointer shadow-inner">
                                            <div className="w-4 h-4 rounded-full bg-white absolute left-0.5 top-0.5 shadow-sm"></div>
                                        </div>
                                    </div>
                                    <div className="pt-4 flex justify-end">
                                        <button className="bg-purple-600 text-white px-6 py-2.5 rounded-xl font-black text-sm shadow-lg shadow-purple-200 hover:bg-purple-700 transition-colors">
                                            সেটিংস সেভ করুন
                                        </button>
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

export default AdminPanel;
