import React from 'react';
import { ArrowLeft, Zap, Bell, Verified, Cpu, Hourglass, Lock, ChevronRight, Play, Brain } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface PathScreenProps {
  onLessonClick?: () => void;
}

export default function PathScreen({ onLessonClick }: PathScreenProps) {
  return (
    <div className="pt-8 px-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="active:scale-95 transition-transform text-primary">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="font-headline font-bold tracking-tight text-lg text-primary">Lộ trình học tập</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-tertiary-container/20 text-tertiary px-3 py-1 rounded-full flex items-center gap-1.5 border border-tertiary-container/30">
            <Zap className="w-4 h-4 fill-current" />
            <span className="text-[12px] font-bold tracking-wide">450 XP</span>
          </div>
          <Bell className="w-6 h-6 text-on-surface-variant" />
        </div>
      </header>

      {/* Path System */}
      <div className="relative pb-12">
        {/* Central Line */}
        <div className="absolute left-8 top-12 bottom-0 w-[4px] bg-gradient-to-b from-primary via-primary-container to-surface-container rounded-full opacity-30"></div>

        {/* Stage 1 */}
        <section className="relative mb-16">
          <div className="flex items-center gap-6">
            <div className="relative z-10 w-16 h-16 flex items-center justify-center rounded-2xl bg-primary shadow-lg">
              <Verified className="w-8 h-8 text-white fill-current" />
              <div className="absolute -top-2 -right-2 bg-secondary-container text-secondary p-1 rounded-lg text-[10px] font-bold border-2 border-surface">DONE</div>
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-primary tracking-tight">Stage 01</span>
              <h2 className="font-headline font-extrabold text-xl text-on-surface leading-tight">AI Cơ bản cho Báo cáo</h2>
            </div>
          </div>
        </section>

        {/* Stage 2 */}
        <section className="relative mb-16">
          <div className="flex items-center gap-6 mb-8">
            <div className="relative z-10 w-20 h-20 flex items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-primary-container shadow-xl ring-4 ring-primary/10">
              <Cpu className="w-10 h-10 text-white fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-primary tracking-tight">Stage 02 • Đang học</span>
              <h2 className="font-headline font-extrabold text-2xl text-on-surface leading-tight">AI Trung cấp cho Thiết kế</h2>
            </div>
          </div>

          {/* Lessons */}
          <div className="ml-12 space-y-4 relative">
            <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-primary/20"></div>
            
            <div className="glass-card rounded-2xl p-4 shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center">
                  <Verified className="w-5 h-5 text-primary fill-current" />
                </div>
                <div>
                  <h3 className="font-bold text-on-surface-variant text-sm">Phân tích dữ liệu vận hành</h3>
                  <p className="text-[11px] text-outline">Hoàn thành • 15 phút</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-outline-variant" />
            </div>

            <div 
              onClick={onLessonClick}
              className="bg-white rounded-2xl p-4 shadow-sm border-2 border-primary/10 flex flex-col gap-3 relative overflow-hidden cursor-pointer hover:border-primary/30 transition-all active:scale-[0.98]"
            >
              <div className="absolute top-0 left-0 h-1 bg-primary w-[65%]"></div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-tertiary-container/30 flex items-center justify-center">
                    <Hourglass className="w-5 h-5 text-tertiary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface text-sm">Mô phỏng hiệu suất năng lượng</h3>
                    <p className="text-[11px] text-on-surface-variant">Tiếp tục học • Còn 8 phút</p>
                  </div>
                </div>
                <button className="bg-primary text-white p-2 rounded-xl active:scale-90 transition-transform">
                  <Play className="w-5 h-5 fill-current" />
                </button>
              </div>
            </div>

            <div className="bg-surface-container/50 rounded-2xl p-4 border border-outline-variant/10 flex items-center justify-between opacity-60">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-variant flex items-center justify-center">
                  <Lock className="w-5 h-5 text-outline" />
                </div>
                <div>
                  <h3 className="font-bold text-on-surface-variant text-sm">Tối ưu hóa lưới điện thông minh</h3>
                  <p className="text-[11px] text-outline">Chưa mở khóa</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stage 3 */}
        <section className="relative">
          <div className="flex items-center gap-6">
            <div className="relative z-10 w-16 h-16 flex items-center justify-center rounded-2xl bg-surface-container-highest border-2 border-outline-variant/20 shadow-inner">
              <Lock className="w-8 h-8 text-outline" />
            </div>
            <div className="flex flex-col opacity-50">
              <span className="font-headline font-bold text-outline tracking-tight">Stage 03</span>
              <h2 className="font-headline font-extrabold text-xl text-on-surface-variant leading-tight">AI Nâng cao cho Rủi ro</h2>
            </div>
          </div>
        </section>
      </div>

      {/* Floating Action */}
      <button className="fixed bottom-28 right-6 w-14 h-14 bg-tertiary-container text-tertiary rounded-full shadow-xl flex items-center justify-center active:scale-90 transition-all z-40 border-4 border-surface">
        <Brain className="w-8 h-8 fill-current" />
      </button>
    </div>
  );
}
