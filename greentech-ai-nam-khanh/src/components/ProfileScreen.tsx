import React from 'react';
import { Leaf, Rocket, Award, Stars, Bolt, Shield, ChevronRight, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProfileScreen() {
  return (
    <div className="pt-8 px-6 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Top Bar */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container p-0.5">
            <img 
              src="https://picsum.photos/seed/engineer/200/200" 
              alt="Profile" 
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-headline font-black tracking-tighter text-xl text-primary">KINETIC</span>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full text-primary hover:opacity-80 transition-opacity active:scale-90">
          <Leaf className="w-6 h-6" />
        </button>
      </header>

      {/* Profile Identity */}
      <section className="relative group">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-headline font-extrabold text-4xl tracking-tight text-on-surface mb-2">Nguyễn Văn A</h1>
            <div className="flex items-center gap-3">
              <span className="px-4 py-1.5 rounded-full bg-primary-container/10 text-primary font-bold text-sm">Cấp độ 39</span>
              <span className="px-4 py-1.5 rounded-full bg-tertiary-container/20 text-tertiary font-bold text-sm">Lvl. 16</span>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest text-on-surface-variant font-bold mb-1">Chuỗi ngày</p>
              <p className="text-2xl font-headline font-black text-primary">124</p>
            </div>
            <div className="h-10 w-[1px] bg-outline-variant/30"></div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest text-on-surface-variant font-bold mb-1">Xếp hạng</p>
              <p className="text-2xl font-headline font-black text-secondary">#08</p>
            </div>
          </div>
        </div>
      </section>

      {/* Radar Chart Card */}
      <section className="bg-surface rounded-[32px] p-8 shadow-sm relative overflow-hidden flex flex-col items-center justify-center border border-outline-variant/10">
        <div className="absolute inset-0 radar-grid opacity-20"></div>
        <div className="relative z-10 w-full max-w-sm aspect-square flex items-center justify-center">
          <svg className="w-full h-full drop-shadow-xl" viewBox="0 0 200 200">
            <circle cx="100" cy="100" fill="none" r="40" stroke="#bccabe" strokeDasharray="2 2" strokeWidth="0.5"></circle>
            <circle cx="100" cy="100" fill="none" r="60" stroke="#bccabe" strokeDasharray="2 2" strokeWidth="0.5"></circle>
            <circle cx="100" cy="100" fill="none" r="80" stroke="#bccabe" strokeWidth="1"></circle>
            <line stroke="#bccabe" strokeWidth="1" x1="100" x2="100" y1="20" y2="180"></line>
            <line stroke="#bccabe" strokeWidth="1" x1="20" x2="180" y1="100" y2="100"></line>
            <polygon 
              fill="url(#radarGradient)" 
              fillOpacity="0.6" 
              points="100,40 170,100 100,150 40,100" 
              stroke="#00a86b" 
              strokeLinejoin="round" 
              strokeWidth="3"
            ></polygon>
            <defs>
              <linearGradient id="radarGradient" x1="0%" x2="100%" y1="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#006d43', stopOpacity: 1 }}></stop>
                <stop offset="100%" style={{ stopColor: '#00a86b', stopOpacity: 1 }}></stop>
              </linearGradient>
            </defs>
            <circle cx="100" cy="40" fill="#006d43" r="4"></circle>
            <circle cx="170" cy="100" fill="#006d43" r="4"></circle>
            <circle cx="100" cy="150" fill="#006d43" r="4"></circle>
            <circle cx="40" cy="100" fill="#006d43" r="4"></circle>
          </svg>
          
          <div className="absolute top-0 text-center">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant">Lộ trình AI</p>
            <p className="text-primary font-bold">85%</p>
          </div>
          <div className="absolute right-0 text-right">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant">Báo cáo KPI</p>
            <p className="text-primary font-bold">92%</p>
          </div>
          <div className="absolute bottom-0 text-center">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant">Thư viện tri thức</p>
            <p className="text-primary font-bold">60%</p>
          </div>
          <div className="absolute left-0 text-left">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant">Đấu trường AI</p>
            <p className="text-primary font-bold">74%</p>
          </div>
        </div>
        <div className="mt-8 text-center">
          <p className="font-headline font-bold text-lg">Chỉ số năng lực Kinetic</p>
          <p className="text-on-surface-variant text-sm mt-1">Phân tích dựa trên 12 hoạt động gần nhất</p>
        </div>
      </section>

      {/* Badges and Goal */}
      <section className="grid grid-cols-1 gap-6">
        <div className="bg-surface-container-low rounded-[32px] p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-headline font-bold text-xl">Huy hiệu 3D</h3>
            <Award className="w-6 h-6 text-secondary" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center transform group-hover:-translate-y-2 transition-transform">
                <Stars className="w-8 h-8 text-primary fill-current" />
              </div>
              <p className="text-[10px] font-bold text-center uppercase tracking-tighter">Tân binh AI</p>
            </div>
            <div className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center transform group-hover:-translate-y-2 transition-transform">
                <Bolt className="w-8 h-8 text-tertiary fill-current" />
              </div>
              <p className="text-[10px] font-bold text-center uppercase tracking-tighter">Cải tiến nhỏ</p>
            </div>
            <div className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center transform group-hover:-translate-y-2 transition-transform">
                <Shield className="w-8 h-8 text-secondary fill-current" />
              </div>
              <p className="text-[10px] font-bold text-center uppercase tracking-tighter">Vệ binh xanh</p>
            </div>
          </div>
          <button className="w-full py-4 rounded-2xl border border-outline-variant/30 text-on-surface-variant font-bold text-sm hover:bg-white transition-colors">
            Xem tất cả 42 huy hiệu
          </button>
        </div>

        <div className="bg-gradient-to-br from-primary to-primary-container rounded-[32px] p-6 text-white relative overflow-hidden shadow-xl">
          <Award className="absolute -bottom-4 -right-4 text-white/10 w-24 h-24 rotate-12" />
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Mục tiêu quý 2</p>
          <h4 className="font-headline font-bold text-2xl mt-1">Chuyên gia Năng lượng</h4>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-sm opacity-90">Tiến độ hiện tại</p>
              <p className="text-xl font-bold">8/10 Bài giảng</p>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-white/20 flex items-center justify-center text-xs font-bold">
              80%
            </div>
          </div>
        </div>
      </section>

      {/* Tasks */}
      <section className="space-y-6 pb-8">
        <h2 className="font-headline font-extrabold text-2xl tracking-tight">Nhiệm vụ hôm nay</h2>
        <div className="space-y-4">
          <div className="glass-card rounded-3xl p-6 flex items-center gap-5 hover:scale-[1.02] transition-transform cursor-pointer">
            <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
              <img 
                src="https://picsum.photos/seed/wind/200/200" 
                alt="Wind Turbine" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <p className="text-[10px] font-black uppercase tracking-widest text-primary">Academy</p>
              </div>
              <h4 className="font-bold text-on-surface">Học về Turbine gió</h4>
              <p className="text-xs text-on-surface-variant">Lý thuyết cơ bản & Hiệu suất</p>
            </div>
            <ChevronRight className="w-5 h-5 text-outline-variant" />
          </div>

          <div className="glass-card rounded-3xl p-6 flex items-center gap-5 hover:scale-[1.02] transition-transform cursor-pointer">
            <div className="w-16 h-16 rounded-2xl bg-secondary-container/20 flex items-center justify-center shrink-0">
              <BarChart3 className="w-8 h-8 text-secondary fill-current" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <p className="text-[10px] font-black uppercase tracking-widest text-secondary">Báo cáo</p>
              </div>
              <h4 className="font-bold text-on-surface">Báo cáo hiệu suất tuần</h4>
              <p className="text-xs text-on-surface-variant">Phân tích dữ liệu vận hành AI</p>
            </div>
            <ChevronRight className="w-5 h-5 text-outline-variant" />
          </div>
        </div>
      </section>
    </div>
  );
}
