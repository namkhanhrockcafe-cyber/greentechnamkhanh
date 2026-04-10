import React, { useState } from 'react';
import Layout from './components/Layout';
import ProfileScreen from './components/ProfileScreen';
import ArenaScreen from './components/ArenaScreen';
import KPIScreen from './components/KPIScreen';
import LibraryScreen from './components/LibraryScreen';
import PathScreen from './components/PathScreen';
import LessonDetailScreen from './components/LessonDetailScreen';
import { Screen } from './types';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <ProfileScreen />;
      case 'path':
        return <PathScreen onLessonClick={() => setActiveScreen('lesson-detail')} />;
      case 'library':
        return <LibraryScreen />;
      case 'reports':
        return <KPIScreen />;
      case 'arena':
        return <ArenaScreen />;
      case 'lesson-detail':
        return <LessonDetailScreen onBack={() => setActiveScreen('path')} />;
      case 'profile':
        return (
          <div className="pt-8 px-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl font-headline font-extrabold">Hồ sơ cá nhân</h1>
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-outline-variant/10 flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary-container mb-6">
                <img src="https://picsum.photos/seed/engineer/200/200" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h2 className="text-2xl font-bold">Nguyễn Văn A</h2>
              <p className="text-on-surface-variant">Kỹ sư Năng lượng AI • Senior</p>
              
              <div className="grid grid-cols-2 gap-4 w-full mt-8">
                <div className="bg-surface-container-low p-4 rounded-2xl">
                  <p className="text-xs font-bold text-outline uppercase">Kinh nghiệm</p>
                  <p className="text-lg font-bold">8 năm</p>
                </div>
                <div className="bg-surface-container-low p-4 rounded-2xl">
                  <p className="text-xs font-bold text-outline uppercase">Dự án</p>
                  <p className="text-lg font-bold">24+</p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <ProfileScreen />;
    }
  };

  return (
    <Layout activeScreen={activeScreen} onScreenChange={setActiveScreen}>
      {renderScreen()}
    </Layout>
  );
}
