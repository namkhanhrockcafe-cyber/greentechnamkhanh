import React from 'react';
import { Search, Menu, ArrowRight, Terminal, Bot, Download, FileText, Video, Eye, Timer, Calendar, Clock, MapPin } from 'lucide-react';

export default function LibraryScreen() {
  return (
    <div className="pt-8 px-6 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Top Bar */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Menu className="text-primary w-6 h-6" />
          <h1 className="text-xl font-extrabold text-primary font-headline tracking-tight">Knowledge Library</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden border-2 border-primary/20">
          <img src="https://picsum.photos/seed/user4/100/100" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </header>

      {/* Search & Tabs */}
      <section className="space-y-8">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
          <input 
            className="w-full pl-12 pr-4 py-4 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-secondary text-on-surface-variant font-medium transition-all" 
            placeholder="Tìm kiếm khóa học, tài liệu, workshop..." 
            type="text"
          />
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Khám phá tri thức</h2>
          <span className="text-primary font-bold text-sm flex items-center gap-1 cursor-pointer">
            Xem tất cả <ArrowRight className="w-4 h-4" />
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          <button className="px-6 py-2.5 rounded-full bg-gradient-to-br from-primary to-primary-container text-white font-bold text-sm shadow-lg shadow-primary/20 whitespace-nowrap">Khóa học</button>
          <button className="px-6 py-2.5 rounded-full bg-surface-container text-on-surface-variant font-bold text-sm hover:bg-surface-variant transition-colors whitespace-nowrap">Case Studies</button>
          <button className="px-6 py-2.5 rounded-full bg-surface-container text-on-surface-variant font-bold text-sm hover:bg-surface-variant transition-colors whitespace-nowrap">Lịch Workshop</button>
        </div>
      </section>

      {/* Featured Course */}
      <section className="group cursor-pointer">
        <div className="relative rounded-[2rem] overflow-hidden aspect-[16/9] shadow-xl transition-transform duration-500 group-hover:scale-[1.01]">
          <img 
            src="https://picsum.photos/seed/windfarm/800/450" 
            alt="Wind Farm" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-tertiary-container text-tertiary rounded-full text-xs font-bold uppercase tracking-widest">Nổi bật</span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded-full text-xs font-bold">12 Bài học</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 leading-tight">Ứng dụng AI trong tối ưu hóa trang trại gió</h3>
            <p className="text-white/80 text-sm max-w-md">Khám phá cách Machine Learning giúp dự báo sản lượng và bảo trì chủ động tuabin gió.</p>
          </div>
        </div>
      </section>

      {/* Secondary Courses */}
      <section className="grid grid-cols-1 gap-6">
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-outline-variant/10 flex flex-col justify-between group hover:shadow-md transition-shadow">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-secondary-container/30 flex items-center justify-center text-secondary mb-4">
              <Terminal className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Tự động hóa báo cáo với Python</h3>
            <p className="text-on-surface-variant text-sm line-clamp-2">Xây dựng quy trình xử lý dữ liệu tự động cho các chỉ số môi trường.</p>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs font-bold text-primary">TIẾP TỤC HỌC</span>
            <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="bg-white/70 backdrop-blur-xl p-8 rounded-[2rem] border border-outline-variant/10 relative overflow-hidden">
        <h2 className="text-2xl font-extrabold mb-6 flex items-center gap-2">
          <Download className="text-primary w-6 h-6" />
          Tải xuống
        </h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-3 bg-white/50 rounded-2xl hover:bg-white transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold truncate">Báo cáo ESG 2023.pdf</p>
              <p className="text-[10px] text-on-surface-variant font-bold opacity-60">12.4 MB</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-3 bg-white/50 rounded-2xl hover:bg-white transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
              <Video className="w-5 h-5" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold truncate">Training_Video_L1.mp4</p>
              <p className="text-[10px] text-on-surface-variant font-bold opacity-60">85.2 MB</p>
            </div>
          </div>
        </div>
        <button className="w-full mt-6 py-3 rounded-2xl border-2 border-primary/20 text-primary font-bold text-sm hover:bg-primary/5 transition-colors">Quản lý tệp</button>
      </section>

      {/* Case Studies */}
      <section className="bg-surface-container p-8 rounded-[2rem] space-y-6">
        <h2 className="text-2xl font-extrabold">Case Studies thực tế</h2>
        <div className="grid grid-cols-1 gap-4">
          <div className="p-5 bg-white rounded-3xl group hover:shadow-lg transition-all">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-black tracking-widest bg-secondary text-white px-2 py-0.5 rounded uppercase">Data Science</span>
            </div>
            <h4 className="font-bold text-lg mb-2">Tối ưu lưới điện thông minh tại Singapore</h4>
            <div className="flex items-center gap-3 text-xs text-on-surface-variant font-medium">
              <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> 1.2k</span>
              <span className="flex items-center gap-1"><Timer className="w-3 h-3" /> 15 phút</span>
            </div>
          </div>
        </div>
      </section>

      {/* Workshops */}
      <section className="space-y-8 pb-8">
        <h2 className="text-2xl font-extrabold flex items-center justify-between">
          Sự kiện & Workshop sắp tới
          <span className="text-sm font-bold text-on-surface-variant/60">Tháng 12, 2023</span>
        </h2>
        <div className="space-y-6">
          <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-[2rem] border border-outline-variant/10 shadow-sm">
            <div className="flex flex-col items-center justify-center w-24 h-24 bg-surface-container rounded-[1.5rem] shrink-0">
              <span className="text-xs font-bold text-primary uppercase">Thứ 6</span>
              <span className="text-4xl font-extrabold">15</span>
            </div>
            <div className="flex-1 text-center">
              <h4 className="text-xl font-bold mb-1">Workshop: AI cho Net Zero</h4>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-on-surface-variant font-medium">
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 14:00 - 17:00</span>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Online qua Zoom</span>
              </div>
            </div>
            <button className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-3 rounded-2xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all">Đăng ký</button>
          </div>
        </div>
      </section>
    </div>
  );
}
