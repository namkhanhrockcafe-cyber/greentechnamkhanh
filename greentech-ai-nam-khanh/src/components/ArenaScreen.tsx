import React from 'react';
import { Stars, Calendar, Award, Trophy, ArrowUp, ArrowDown, CheckCircle2, Circle, Lock, Swords, Zap } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function ArenaScreen() {
  const leaderboard = [
    { id: 1, name: 'Minh Hoàng', role: 'Chuyên gia năng lượng', xp: '12,450', trend: 2, avatar: 'https://picsum.photos/seed/user1/100/100' },
    { id: 2, name: 'Bạn (Tôi)', role: 'Đang bứt phá!', xp: '11,820', trend: 5, avatar: 'https://picsum.photos/seed/user2/100/100', highlight: true },
    { id: 3, name: 'Lan Anh', role: 'Kỹ sư AI', xp: '10,900', trend: -1, avatar: 'https://picsum.photos/seed/user3/100/100' },
  ];

  return (
    <div className="pt-8 px-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
            <img src="https://picsum.photos/seed/me/100/100" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <h1 className="text-primary font-headline tracking-tight font-bold text-lg leading-tight">Đấu trường AI</h1>
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-bold bg-tertiary-container text-tertiary px-1.5 py-0.5 rounded-full uppercase tracking-tighter">Cấp 24</span>
              <div className="w-16 h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div className="bg-primary w-2/3 h-full"></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Contest Banner */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary to-primary-container p-8 shadow-xl text-white">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold mb-4 uppercase tracking-widest">
            <Stars className="w-3 h-3 fill-current" />
            Sự kiện đặc biệt
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight mb-4">Cuộc thi Sáng kiến Đổi mới AI</h2>
          <div className="space-y-2 mb-8">
            <div className="flex items-center gap-2 text-white/90">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">Thời hạn: 30/11</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <Award className="w-4 h-4" />
              <span className="font-medium">Giải thưởng: 100.000.000 VND</span>
            </div>
          </div>
          <button className="bg-white text-primary px-8 py-3.5 rounded-xl font-bold text-lg hover:bg-surface-container-low transition-colors active:scale-95 transform duration-200">
            Tham gia ngay
          </button>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="bg-surface-container-low rounded-[2rem] p-8 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-on-surface">Bảng xếp hạng</h3>
          <div className="flex bg-surface-container rounded-lg p-1">
            <button className="px-4 py-1 text-sm font-bold bg-white rounded-md shadow-sm">Tuần</button>
            <button className="px-4 py-1 text-sm font-medium text-on-surface-variant">Tháng</button>
          </div>
        </div>
        <div className="space-y-4">
          {leaderboard.map((user) => (
            <div 
              key={user.id}
              className={cn(
                "flex items-center gap-4 p-4 rounded-2xl border transition-all",
                user.highlight 
                  ? "bg-gradient-to-r from-primary-container/10 to-transparent border-primary-container/30 ring-4 ring-primary-container/5 scale-[1.02]" 
                  : "bg-white shadow-sm border-outline-variant/10"
              )}
            >
              <span className={cn("text-xl font-extrabold w-6", user.id === 1 ? "text-tertiary" : user.id === 2 ? "text-primary" : "text-on-surface-variant/40")}>
                {user.id}
              </span>
              <img src={user.avatar} alt={user.name} className={cn("w-12 h-12 rounded-full", user.highlight && "border-2 border-primary-container")} referrerPolicy="no-referrer" />
              <div className="flex-grow">
                <p className="font-bold text-on-surface">{user.name}</p>
                <p className={cn("text-xs", user.highlight ? "text-primary font-semibold" : "text-on-surface-variant")}>{user.role}</p>
              </div>
              <div className="text-right">
                <p className={cn("font-extrabold", user.highlight || user.id === 1 ? "text-primary" : "text-on-surface")}>{user.xp} XP</p>
                <span className={cn("text-[10px] font-bold flex items-center justify-end", user.trend > 0 ? "text-primary" : "text-error")}>
                  {user.trend > 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                  {Math.abs(user.trend)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats & Badges */}
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-surface-container-highest rounded-[2rem] p-8 flex flex-col items-center justify-center text-center">
          <Zap className="text-primary w-12 h-12 mb-4 fill-current" />
          <h4 className="text-lg font-bold text-on-surface-variant uppercase tracking-tighter">Chỉ số năng lượng</h4>
          <p className="text-4xl font-black text-primary my-2">98%</p>
          <p className="text-sm text-on-surface-variant px-4">Bạn đang nằm trong top 5% người học năng nổ nhất tuần này!</p>
        </div>

        <div className="bg-tertiary-container/10 rounded-[2rem] p-8 border-2 border-tertiary-container/20">
          <h4 className="text-lg font-bold text-tertiary mb-4">Nhiệm vụ hàng ngày</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-tertiary w-5 h-5 fill-current" />
              <span className="text-sm font-medium">Hoàn thành bài tập Lab về Solar AI</span>
            </li>
            <li className="flex items-start gap-3 text-on-surface/50">
              <Circle className="w-5 h-5" />
              <span className="text-sm font-medium">Đạt 500 XP trong Arena</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Badge Collection */}
      <section className="space-y-6 pb-8">
        <h3 className="text-2xl font-bold text-on-surface">Bộ sưu tập Huy hiệu 3D</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm flex flex-col items-center text-center group hover:-translate-y-2 transition-transform">
            <div className="w-20 h-20 mb-4 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-tertiary-container rounded-full blur-xl opacity-20"></div>
              <Award className="w-12 h-12 text-tertiary fill-current relative" />
            </div>
            <p className="font-bold text-on-surface text-sm">Cấp độ chuyên gia</p>
            <p className="text-[10px] text-tertiary font-bold uppercase mt-1">Hạng Vàng</p>
          </div>
          <div className="bg-surface-container/50 border-2 border-dashed border-outline-variant rounded-3xl p-6 flex flex-col items-center text-center opacity-60">
            <div className="w-20 h-20 mb-4 flex items-center justify-center">
              <Lock className="w-12 h-12 text-outline-variant" />
            </div>
            <p className="font-bold text-on-surface-variant text-sm">Hiệp sĩ Gió</p>
            <p className="text-[10px] text-outline-variant font-bold uppercase mt-1">Chưa mở khóa</p>
          </div>
        </div>
      </section>
    </div>
  );
}
