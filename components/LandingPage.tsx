
import React, { useState } from 'react';

interface Props {
  onStart: (name: string) => void;
}

const LandingPage: React.FC<Props> = ({ onStart }) => {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) onStart(name);
    else alert("Hãy nhập tên của bạn để bắt đầu hành trình!");
  };

  // Historical image seeds for the background
  const row1 = ['history', 'ancient', 'temple', 'battle', 'warrior', 'culture'];
  const row2 = ['vietnam', 'dynasty', 'palace', 'river', 'mountain', 'village'];
  const row3 = ['monument', 'statue', 'scroll', 'artifact', 'ceremony', 'flag'];

  return (
    <div className="relative flex-1 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Scrolling Wall with Shelves */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="flex flex-col gap-8 h-full py-8">
          {[row1, row2, row3].map((row, rowIndex) => (
            <div key={rowIndex} className="relative">
              {/* Shelf Line */}
              <div className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-900/50 to-transparent" />
              
              <div 
                className={`flex gap-6 whitespace-nowrap ${rowIndex % 2 === 0 ? 'animate-scroll-left' : 'animate-scroll-right'}`}
              >
                {[...row, ...row].map((seed, imgIndex) => (
                  <div 
                    key={imgIndex} 
                    className="w-72 h-44 rounded-sm border-2 border-yellow-900/20 overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                  >
                    <img 
                      src={`https://picsum.photos/seed/${seed}${rowIndex}${imgIndex}/500/300`} 
                      alt="History" 
                      className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10 backdrop-blur-[1px]" />

      {/* Content */}
      <div className="relative z-20 max-w-4xl w-full px-6 space-y-12 text-center animate-in fade-in zoom-in duration-1000">
        <div className="space-y-2">
          <h2 className="text-[#8b4513] font-playfair text-sm md:text-lg tracking-[0.6em] uppercase font-bold drop-shadow-md">
            VANG VỌNG NGÀN NĂM
          </h2>
          <h1 className="text-7xl md:text-9xl font-playfair font-black bg-gradient-to-b from-[#d4af37] via-[#b8860b] to-[#8b4513] bg-clip-text text-transparent drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] filter brightness-110">
            Việt Sử Ca
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 max-w-md mx-auto">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Nhập danh tính của bạn..." 
              className="w-full bg-black/60 border-b-2 border-yellow-900/50 px-6 py-4 text-xl font-playfair text-yellow-500 focus:outline-none focus:border-yellow-600 transition-all text-center placeholder:text-yellow-900/80 placeholder:font-bold"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-yellow-600 transition-all duration-500 group-focus-within:w-full" />
          </div>
          
          <button 
            type="submit"
            className="group relative w-full px-10 py-5 bg-gradient-to-r from-yellow-900 via-yellow-800 to-yellow-900 hover:from-yellow-800 hover:to-yellow-700 text-yellow-100 font-playfair font-bold text-xl tracking-[0.1em] transition-all duration-500 rounded-sm border border-yellow-600/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)] active:scale-95"
          >
            <span className="relative z-10">Bắt đầu hành trình</span>
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </form>

        <div className="pt-16 flex justify-center gap-12 opacity-30">
          {['HÀO KHÍ', 'TRUNG KIÊN', 'BẤT KHUẤT'].map((word) => (
            <span key={word} className="text-[10px] font-playfair tracking-[0.4em]">{word}</span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: scroll-left 25s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 25s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
