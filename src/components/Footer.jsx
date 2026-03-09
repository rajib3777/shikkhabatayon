import React from 'react';
import { Link } from 'react-router-dom';
import {
    BookOpen, Facebook, Twitter, Instagram, Linkedin,
    Mail, Phone, MapPin, ArrowRight, ShieldCheck, Heart
} from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white pt-32 pb-12 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-400"></div>

            <div className="container-custom">
                {/* Upper Footer CTA */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
                    <div className="space-y-6">
                        <h3 className="text-4xl lg:text-5xl font-black leading-tight text-white">ভবিষ্যৎ প্রস্তুতি <br /><span className="text-cyan-400 font-black">আজ থেকেই শুরু হোক।</span></h3>
                        <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-lg">
                            আমাদের সাথে যুক্ত হয়ে আপনি কেবল একটি সার্টিফিকেট পাবেন না, পাবেন জীবনের জন্য প্রয়োজনীয় জ্ঞান এবং দক্ষতা।
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/signup" className="btn-premium btn-primary-gradient px-10 py-4 text-base shadow-xl shadow-purple-900/40">
                            একাউন্ট তৈরি করুন
                            <ArrowRight size={20} />
                        </Link>
                        <a href="tel:+8801712345678" className="btn-premium bg-white/5 border border-white/10 hover:bg-white/10 px-10 py-4 text-base">
                            সরাসরি কল করুন
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    <div className="space-y-8">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="bg-purple-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-purple-600/30">
                                <BookOpen size={24} />
                            </div>
                            <span className="text-2xl font-black tracking-tighter uppercase px-1">শিক্ষাবাতায়ন</span>
                        </Link>
                        <p className="text-slate-400 font-medium leading-relaxed text-sm">
                            ডিজিটাল বাংলাদেশের ডিজিটাল লার্নিং প্ল্যাটফর্ম। আমরা শিক্ষার আলো ঘরে ঘরে পৌঁছে দিতে দায়বদ্ধ। আমাদের লক্ষ্য প্রতিটি শিক্ষার্থীর মেধা বিকাশে সহায়তা করা।
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:bg-purple-600 transition-all border border-white/5 hover:border-purple-500 hover:shadow-xl hover:shadow-purple-600/40 group">
                                    <Icon size={20} className="group-hover:scale-110 transition-transform" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black mb-10 border-l-4 border-purple-600 pl-4 uppercase tracking-[0.4em] text-purple-400">গুরুত্বপূর্ণ লিঙ্ক</h4>
                        <ul className="space-y-5 text-slate-400 font-bold text-sm">
                            {['হোম পেজ', 'অনলাইন কোর্স', 'সেরা শিক্ষকবৃন্দ', 'আমাদের সম্পর্কে', 'যোগাযোগ কেন্দ্র'].map(item => (
                                <li key={item}><a href="#" className="hover:text-purple-400 transition-all flex items-center gap-3 group"><span className="w-1.5 h-1.5 rounded-full bg-purple-600 opacity-0 group-hover:opacity-100 transition-all"></span> {item}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black mb-10 border-l-4 border-blue-600 pl-4 uppercase tracking-[0.4em] text-blue-400">যোগাযোগ</h4>
                        <ul className="space-y-6 text-slate-400 font-medium text-sm">
                            <li className="flex gap-4 group">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-blue-600/20 transition-colors">
                                    <MapPin size={18} className="text-purple-500" />
                                </div>
                                <span className="pt-1">হাটিকুমরুল, সলঙ্গা, সিরাজগঞ্জ, ঢাকাবিভাগ</span>
                            </li>
                            <li className="flex gap-4 group">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-blue-600/20 transition-colors">
                                    <Phone size={18} className="text-blue-500" />
                                </div>
                                <span className="pt-1">+৮৮০১৭১২-৩৪৫৬৭৮</span>
                            </li>
                            <li className="flex gap-4 group">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-blue-600/20 transition-colors">
                                    <Mail size={18} className="text-cyan-500" />
                                </div>
                                <span className="pt-1">hello@shikkhabatayon.com</span>
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black mb-10 border-l-4 border-cyan-600 pl-4 uppercase tracking-[0.4em] text-cyan-400">সিকিউরিটি</h4>
                        <div className="bg-white/5 rounded-3xl p-8 border border-white/5 space-y-6">
                            <div className="flex items-center gap-4">
                                <ShieldCheck size={32} className="text-cyan-400" />
                                <div>
                                    <h5 className="font-black text-xs">SSL সুরক্ষিত</h5>
                                    <p className="text-[10px] text-slate-500 font-bold">আপনার ডাটা সম্পূর্ণ নিরাপদ</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Heart size={32} className="text-red-400" />
                                <div>
                                    <h5 className="font-black text-xs">সাপোর্ট ২৪/৭</h5>
                                    <p className="text-[10px] text-slate-500 font-bold">আমরা আছি আপনার পাশে</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">
                    <p>© ২০২৬ শিক্ষাবাতায়ন। সর্বস্বত্ব সংরক্ষিত।</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-all underline underline-offset-4 decoration-purple-600/30">প্রাইভেসি পলিসি</a>
                        <a href="#" className="hover:text-white transition-all underline underline-offset-4 decoration-purple-600/30">শর্তাবলী ও নিয়ম</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
