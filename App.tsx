import React, { useState } from 'react';
import { GameMode } from './types';
import { YearToCentury } from './components/YearToCentury';
import { CenturyToYear } from './components/CenturyToYear';
import { Calendar, Clock, BookOpen } from 'lucide-react';

export default function App() {
  const [mode, setMode] = useState<GameMode>(GameMode.MENU);

  const renderContent = () => {
    switch (mode) {
      case GameMode.YEAR_TO_CENTURY:
        return <YearToCentury onBack={() => setMode(GameMode.MENU)} />;
      case GameMode.CENTURY_TO_YEAR:
        return <CenturyToYear onBack={() => setMode(GameMode.MENU)} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-4xl mx-auto p-6">
            <header className="text-center mb-12">
              <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-4 tracking-tight">
                Tijdmachine Trainer
              </h1>
              <p className="text-xl text-white/90 font-medium">
                Word een meester in de tijd! Oefen met jaartallen en eeuwen.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              <button
                onClick={() => setMode(GameMode.YEAR_TO_CENTURY)}
                className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Calendar size={120} className="text-fun-blue" />
                </div>
                <div className="relative z-10 flex flex-col items-start text-left">
                  <div className="p-4 bg-fun-blue/10 rounded-2xl mb-6">
                    <Calendar size={40} className="text-fun-blue" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Van Jaar naar Eeuw</h2>
                  <p className="text-gray-500 text-lg mb-6">
                    Ik geef een jaartal, jij zegt welke eeuw het is.
                    <br />
                    <span className="text-sm font-semibold text-fun-blue mt-2 block bg-fun-blue/5 py-1 px-2 rounded inline-block">
                      Bijv: 1492 = 15e eeuw
                    </span>
                  </p>
                  <div className="mt-auto flex items-center text-fun-blue font-bold text-xl group-hover:translate-x-2 transition-transform">
                    Starten <span className="ml-2">→</span>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setMode(GameMode.CENTURY_TO_YEAR)}
                className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Clock size={120} className="text-fun-red" />
                </div>
                <div className="relative z-10 flex flex-col items-start text-left">
                  <div className="p-4 bg-fun-red/10 rounded-2xl mb-6">
                    <Clock size={40} className="text-fun-red" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Van Eeuw naar Jaar</h2>
                  <p className="text-gray-500 text-lg mb-6">
                    Ik noem een eeuw, jij noemt een jaartal dat erin past.
                    <br />
                    <span className="text-sm font-semibold text-fun-red mt-2 block bg-fun-red/5 py-1 px-2 rounded inline-block">
                      Bijv: 12e eeuw = 1150
                    </span>
                  </p>
                  <div className="mt-auto flex items-center text-fun-red font-bold text-xl group-hover:translate-x-2 transition-transform">
                    Starten <span className="ml-2">→</span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-fun-cyan via-fun-blue to-fun-purple font-sans selection:bg-fun-orange">
      {/* Decorative background elements */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
      <div className="fixed bottom-20 right-10 w-64 h-64 bg-fun-orange/20 rounded-full blur-3xl pointer-events-none"></div>

      <nav className="w-full p-4 flex justify-between items-center text-white/90 max-w-6xl mx-auto">
        <div className="flex items-center gap-2 font-bold text-xl">
          <BookOpen size={24} />
          <span>Geschiedenis Hulp</span>
        </div>
      </nav>

      <main className="py-6 px-4">
        {renderContent()}
      </main>
    </div>
  );
}