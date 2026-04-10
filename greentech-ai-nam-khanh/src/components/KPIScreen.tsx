import React from 'react';
import { Search, Lightbulb, CloudUpload, Verified, Bolt, ChevronRight, BarChart3 } from 'lucide-react';

export default function KPIScreen() {
  return (
    <div className="pt-8 px-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <nav className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
            <img src="https://picsum.photos/seed/engineer2/100/100" alt="User Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <h1 className="font-headline font-black text-primary text-xl tracking-tight">Hello, Engineer</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-50 text-primary hover:bg-emerald-100 transition-colors active:scale-95 duration-200">
          <Search className="w-5 h-5" />
        </button>
      </nav>

      {/* Dashboard */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-headline font-bold text-2xl text-on-background">KPI Dashboard</h2>
          <div className="px-3 py-1 bg-tertiary-container text-tertiary rounded-full text-xs font-bold uppercase tracking-wider">Live Metrics</div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {/* Donut Chart */}
          <div className="bg-surface p-6 rounded-[2rem] shadow-sm relative overflow-hidden border border-outline-variant/10">
            <h3 className="font-headline font-bold text-lg mb-6">Hiệu quả dự án AI</h3>
            <div className="flex items-center justify-around">
              <div className="relative w-32 h-32 rounded-full flex items-center justify-center" style={{ background: 'conic-gradient(#006d43 0% 75%, #eceeed 75% 100%)' }}>
                <div className="w-24 h-24 bg-white rounded-full flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-primary">85%</span>
                  <span className="text-[10px] text-outline uppercase font-bold tracking-tighter">Target</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <span className="text-sm font-medium">Hoàn thành</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-surface-container"></div>
                  <span className="text-sm font-medium">Đang chạy</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-surface p-6 rounded-[2rem] shadow-sm border border-outline-variant/10">
            <h3 className="font-headline font-bold text-lg mb-6">Sáng kiến AI đã nộp theo tháng</h3>
            <div className="h-32 flex items-end justify-between gap-2 px-2">
              {[40, 60, 100, 80, 50].map((height, i) => (
                <div key={i} className="w-full bg-primary-container/20 rounded-t-lg relative h-full">
                  <div 
                    className="absolute inset-x-0 bottom-0 bg-primary-container rounded-t-lg transition-all duration-1000" 
                    style={{ height: `${height}%` }}
                  ></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-[10px] font-bold text-outline uppercase px-1">
              <span>T1</span><span>T2</span><span>T3</span><span>T4</span><span>T5</span>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-surface-container-low p-8 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Lightbulb className="w-24 h-24 text-primary" />
        </div>
        <h2 className="font-headline font-bold text-2xl text-primary mb-8">Nộp sáng kiến AI mới</h2>
        <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label className="text-xs font-bold text-outline uppercase ml-4">Tên sáng kiến</label>
            <input className="w-full bg-white border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-secondary transition-all" placeholder="VD: Hệ thống tối ưu năng lượng AI" type="text"/>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-outline uppercase ml-4">Mô tả vấn đề</label>
            <textarea className="w-full bg-white border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-secondary transition-all" placeholder="Nêu khó khăn hiện tại..." rows={2}></textarea>
          </div>
          <div className="border-2 border-dashed border-outline-variant rounded-2xl p-8 flex flex-col items-center justify-center gap-3 bg-white/30 hover:bg-white/50 transition-colors group cursor-pointer">
            <CloudUpload className="w-8 h-8 text-outline group-hover:text-primary transition-colors" />
            <span className="text-sm font-semibold text-on-surface-variant">Tải tệp đính kèm</span>
          </div>
          <button className="w-full py-5 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-white font-headline font-bold text-lg shadow-xl shadow-primary/20 active:scale-[0.98] transition-transform">
            Nộp ngay
          </button>
        </form>
      </section>

      {/* History */}
      <section className="space-y-6 pb-8">
        <div className="flex items-center justify-between">
          <h2 className="font-headline font-bold text-2xl text-on-background">Lịch sử đánh giá KPI</h2>
          <button className="text-primary font-bold text-sm flex items-center gap-1">
            Xem tất cả <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="flex gap-4 p-5 bg-white rounded-3xl border border-outline-variant/10 shadow-sm relative overflow-hidden group">
            <div className="w-14 h-14 rounded-2xl bg-primary-container/10 flex items-center justify-center shrink-0">
              <Verified className="w-8 h-8 text-primary fill-current" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-on-surface">Đánh giá Quý 3/2023</h4>
                <span className="text-primary font-black">9.2/10</span>
              </div>
              <p className="text-sm text-on-surface-variant line-clamp-2">"Sáng kiến tối ưu hóa thuật toán nén dữ liệu IoT của bạn rất xuất sắc, giảm 20% băng thông hệ thống."</p>
              <div className="mt-3 flex gap-2">
                <span className="px-2 py-1 bg-surface-container rounded-lg text-[10px] font-bold text-outline">Manager: Nguyen An</span>
                <span className="px-2 py-1 bg-surface-container rounded-lg text-[10px] font-bold text-outline">15/10/2023</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
