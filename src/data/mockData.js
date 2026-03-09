// Centralized Mock Data for Shikkhabatayon

export const topTeachers = [
    {
        id: 1,
        name: 'ড. কামরুল হাসান',
        subject: 'পদার্থবিজ্ঞান',
        rating: 4.9,
        students: '৫০০+',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'বুয়েট থেকে সফলতার সাথে পাশ করা অভিজ্ঞ শিক্ষক।'
    },
    {
        id: 2,
        name: 'তাহমিনা চৌধুরী',
        subject: 'উচ্চতর গণিত',
        rating: 4.8,
        students: '৩৫০+',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'গণিতকে সহজভাবে বোঝাতে পারদর্শী মেন্টর।'
    },
    {
        id: 3,
        name: 'জাহিদ হাসান',
        subject: 'বাংলা সাহিত্য',
        rating: 4.9,
        students: '৭০০+',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'সাহিত্যের রস ও ব্যাকরণ নিখুঁতভাবে শেখান।'
    },
    {
        id: 4,
        name: 'ফারহানা ইয়াসমিন',
        subject: 'ইংরেজি গ্রামার',
        rating: 4.7,
        students: '৪০০+',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'ইংরেজিকে ভীতি নয়, ভালোবাসতে শেখান।'
    },
];

export const featuredCourses = [
    {
        id: 1,
        title: 'পদার্থবিজ্ঞান ৩য় অধ্যায় - গতি',
        teacher: 'ড. কামরুল হাসান',
        price: '৳ ১২০০',
        originalPrice: '৳ ১৫০০',
        lessons: 15,
        duration: '১০ ঘণ্টা',
        thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&q=80&w=800',
        tag: 'সেরা বিক্রেতা'
    },
    {
        id: 2,
        title: 'সাধারণ গণিত - বীজগণিত অংশ',
        teacher: 'তাহমিনা চৌধুরী',
        price: '৳ ৮০০',
        originalPrice: '৳ ১০০০',
        lessons: 20,
        duration: '১৫ ঘণ্টা',
        thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd48a579a?auto=format&fit=crop&q=80&w=800',
        tag: 'হট ডিল'
    },
    {
        id: 3,
        title: 'ইংরেজি সাহিত্য - এইচএসসি',
        teacher: 'সায়েম চৌধুরী',
        price: '৳ ৯৫০',
        originalPrice: '৳ ১২০০',
        lessons: 12,
        duration: '৮ ঘণ্টা',
        thumbnail: 'https://images.unsplash.com/photo-1546410531-bb4caa1b428d?auto=format&fit=crop&q=80&w=800',
        tag: 'নতুন'
    },
];

export const enrolledClasses = [
    { id: 1, title: 'বাংলা ৩য় অধ্যায় - গদ্য', teacher: 'জাহিদ হাসান', progress: 65, totalLessons: 12, completedLessons: 8, image: 'B' },
    { id: 2, title: 'সাধারণ গণিত - বীজগণিত', teacher: 'ফারহানা ইয়াসমিন', progress: 30, totalLessons: 20, completedLessons: 6, image: 'M' },
    { id: 3, title: 'ইংরেজি সাহিত্য - কবিতা', teacher: 'সায়েম চৌধুরী', progress: 90, totalLessons: 10, completedLessons: 9, image: 'E' },
];

export const recentTransactions = [
    { id: '#TRX-9482', user: 'আরিয়ান রহমান', amount: '৳ ১,৫০০', status: 'সফল', date: '১২ মার্চ, ২০২৬', type: 'কোর্স পারচেজ' },
    { id: '#TRX-9483', user: 'তাহিয়া কবির', amount: '৳ ২,০০০', status: 'সফল', date: '১২ মার্চ, ২০২৬', type: 'টিউশন ফি' },
    { id: '#TRX-9484', user: 'মাহমুদ আলম', amount: '৳ ৫০০', status: 'পেন্ডিং', date: '১১ মার্চ, ২০২৬', type: 'বুকিং' },
    { id: '#TRX-9485', user: 'ফারিয়া ইসলাম', amount: '৳ ৩,০০০', status: 'ব্যর্থ', date: '১১ মার্চ, ২০২৬', type: 'এডভান্স' },
];

export const studentStats = {
    studyTime: '১২ ঘণ্টা',
    booksRead: '০৮টি',
    points: '৫৫০',
    achievements: 4,
    enrolled: 3
};

export const teacherStats = {
    totalEarnings: '৳ ৪৫,৬০০',
    totalStudents: '১,২৮০',
    activeClasses: '১৪',
    rating: 4.9
};

export const demoCredentials = {
    admin: { email: 'admin@shikkhabatayon.com', password: 'admin' },
    teacher: { email: 'teacher@shikkhabatayon.com', password: 'teacher' },
    student: { email: 'student@shikkhabatayon.com', password: 'student' }
};
