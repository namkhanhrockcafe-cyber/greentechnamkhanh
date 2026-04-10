import React from 'react';
import { ArrowLeft, Play, Clock, User, Cpu, Send, HardHat, Paperclip, FileText, Table, Zap, GraduationCap, Download } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface LessonDetailScreenProps {
  onBack: () => void;
}

export default function LessonDetailScreen({ onBack }: LessonDetailScreenProps) {
  return (
    <div className="bg-surface min-h-screen pb-24 animate-in fade-in duration-500">
      {/* Top Navigation */}
      <nav className="bg-surface/70 backdrop-blur-xl sticky top-0 z-50 shadow-sm border-b border-outline-variant/10">
        <div className="flex items-center px-6 h-16 w-full max-w-7xl mx-auto justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-primary/10 rounded-full text-primary active:scale-95 transition-all"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="font-headline font-bold text-lg tracking-tight text-primary">Chi tiết bài học</h1>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-6 lg:grid lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Video & Info */}
        <div className="lg:col-span-8 space-y-8">
          {/* Video Player Section */}
          <section className="relative group rounded-[2.5rem] overflow-hidden aspect-video bg-surface-container-highest shadow-xl border border-outline-variant/10">
            <img 
              alt="Energy Simulation Thumbnail" 
              className="w-full h-full object-cover brightness-75 transition-transform duration-700 group-hover:scale-105" 
              src="https://picsum.photos/seed/energy-grid/1200/675"
              referrerPolicy="no-referrer"
            />
            {/* Video Controls Overlay */}
            <div className="absolute inset-0 flex flex-col justify-between p-8 bg-gradient-to-t from-black/70 via-transparent to-transparent">
              <div className="flex justify-between items-start">
                <span className="px-4 py-1.5 bg-primary/90 text-white text-[10px] font-black rounded-full tracking-widest uppercase">LIVE RECORDING</span>
              </div>
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-center">
                  <button className="w-20 h-20 flex items-center justify-center bg-primary-container text-on-primary-container rounded-full hover:scale-110 active:scale-95 transition-all shadow-2xl ring-8 ring-white/10">
                    <Play className="w-10 h-10 fill-current ml-1" />
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden backdrop-blur-md">
                    <div className="h-full w-1/3 bg-primary-container rounded-full shadow-[0_0_15px_rgba(0,168,107,0.8)]"></div>
                  </div>
                  <div className="flex justify-between text-white text-xs font-bold tracking-wider">
                    <span>15:20</span>
                    <span>45:00</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Lesson Content */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-tertiary-container text-on-tertiary-container px-4 py-1.5 rounded-xl text-[10px] font-black tracking-widest uppercase">AI Optimization</span>
              <span className="flex items-center gap-2 text-on-surface-variant text-sm font-bold">
                <Clock className="w-4 h-4 text-primary" /> 45 phút
              </span>
              <span className="flex items-center gap-2 text-on-surface-variant text-sm font-bold">
                <User className="w-4 h-4 text-primary" /> TS. Nguyễn Anh
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface leading-tight tracking-tight">
              Mô phỏng hiệu suất năng lượng
            </h2>
            <div className="bg-surface-container-low p-8 md:p-10 rounded-[3rem] relative overflow-hidden border border-outline-variant/5">
              {/* Subtle background decoration */}
              <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none">
                <Cpu className="w-64 h-64" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-primary rounded-full"></span>
                Về bài học này
              </h3>
              <p className="text-on-surface-variant leading-relaxed text-lg max-w-3xl font-medium">
                Tìm hiểu cách ứng dụng kiến trúc Neural Networks tiên tiến để tối ưu hóa mạng lưới điện thông minh (Smart Grid). Bài học này tập trung vào việc dự báo phụ tải và mô phỏng hiệu suất truyền tải nhằm giảm thiểu tổn thất năng lượng trong điều kiện vận hành biến đổi.
              </p>
            </div>
          </section>

          {/* Discussion Section */}
          <section className="space-y-8 pt-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-headline font-bold">Thảo luận (24)</h3>
              <button className="text-primary font-bold hover:underline text-sm">Xem tất cả</button>
            </div>
            <div className="space-y-6">
              {/* Input Area */}
              <div className="bg-white p-2 pl-6 rounded-[2rem] flex items-center shadow-sm border border-outline-variant/10 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                <input 
                  className="w-full bg-transparent border-none focus:ring-0 py-4 text-on-surface font-medium" 
                  placeholder="Đặt câu hỏi cho giảng viên..." 
                  type="text"
                />
                <button className="bg-primary text-white px-8 py-4 rounded-[1.5rem] font-bold flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-primary/20">
                  Gửi <Send className="w-4 h-4" />
                </button>
              </div>

              {/* Comments */}
              <div className="space-y-4">
                <div className="flex gap-5 p-6 rounded-[2rem] hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-outline-variant/10">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <HardHat className="w-7 h-7 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-on-surface">Trần Minh Quân</span>
                      <span className="text-[10px] font-bold text-outline uppercase tracking-wider">2 giờ trước</span>
                    </div>
                    <p className="text-on-surface-variant font-medium leading-relaxed">Làm thế nào để xử lý dữ liệu nhiễu từ các cảm biến IoT trong mô hình mô phỏng này ạ?</p>
                    <button className="text-xs font-black text-primary uppercase tracking-widest mt-2 hover:opacity-70 transition-opacity">Trả lời</button>
                  </div>
                </div>

                <div className="flex gap-5 p-6 rounded-[2rem] hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-outline-variant/10">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                    <User className="w-7 h-7 text-secondary" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-on-surface">Lê Thị Mai</span>
                      <span className="text-[10px] font-bold text-outline uppercase tracking-wider">5 giờ trước</span>
                    </div>
                    <p className="text-on-surface-variant font-medium leading-relaxed">Bài giảng rất chi tiết, phần áp dụng LSTM cho dự báo chuỗi thời gian thực sự hữu ích cho dự án của tôi.</p>
                    <button className="text-xs font-black text-primary uppercase tracking-widest mt-2 hover:opacity-70 transition-opacity">Trả lời</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Resources & Sidebar */}
        <aside className="lg:col-span-4 mt-12 lg:mt-0 space-y-8">
          {/* Attachments Card */}
          <div className="bg-surface-container-high rounded-[3rem] p-8 shadow-xl relative overflow-hidden border border-outline-variant/5">
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            <h3 className="text-xl font-headline font-extrabold mb-8 flex items-center gap-3">
              <Paperclip className="text-primary w-6 h-6" />
              Tài liệu đính kèm
            </h3>
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-3xl flex items-center justify-between group cursor-pointer hover:bg-primary-container/10 transition-all border border-outline-variant/10 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface text-sm">HD_Mo_phong.pdf</p>
                    <p className="text-[10px] font-bold text-outline uppercase">2.4 MB</p>
                  </div>
                </div>
                <Download className="w-5 h-5 text-outline group-hover:text-primary transition-colors" />
              </div>

              <div className="bg-white p-5 rounded-3xl flex items-center justify-between group cursor-pointer hover:bg-primary-container/10 transition-all border border-outline-variant/10 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                    <Table className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface text-sm">Dataset_Grid.csv</p>
                    <p className="text-[10px] font-bold text-outline uppercase">15.8 MB</p>
                  </div>
                </div>
                <Download className="w-5 h-5 text-outline group-hover:text-primary transition-colors" />
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-outline-variant/20">
              <div className="flex items-center gap-3 mb-5">
                <Zap className="w-5 h-5 text-tertiary fill-current" />
                <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">Tóm tắt tiến độ</h4>
              </div>
              <div className="bg-surface-container-highest h-4 rounded-full overflow-hidden mb-3 p-1">
                <div className="bg-gradient-to-r from-primary to-primary-container h-full w-2/3 rounded-full shadow-[0_0_10px_rgba(0,168,107,0.3)]"></div>
              </div>
              <p className="text-xs text-right font-black text-primary uppercase tracking-widest">65% Hoàn thành</p>
            </div>
          </div>

          {/* Quiz/Action Banner */}
          <div className="bg-gradient-to-br from-primary to-secondary p-10 rounded-[3rem] text-white relative overflow-hidden shadow-2xl shadow-primary/20 group">
            <div className="relative z-10">
              <h4 className="text-2xl font-headline font-extrabold mb-3">Kiểm tra kiến thức</h4>
              <p className="text-white/80 text-sm mb-8 font-medium leading-relaxed">Hoàn thành bài trắc nghiệm ngắn để nhận chứng chỉ phần học này.</p>
              <button className="bg-white text-primary px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest w-full active:scale-95 transition-all shadow-xl hover:shadow-white/20">
                Bắt đầu ngay
              </button>
            </div>
            {/* 3D Graphic element simulated by shapes */}
            <div className="absolute -right-8 -bottom-8 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <GraduationCap className="w-48 h-48 rotate-12" />
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
