"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function BirthdayPage() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isSurprise, setIsSurprise] = useState(false);
  const [mounted, setMounted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const photos = [
    "/photos/1.jpeg", "/photos/2.jpg", "/photos/3.jpeg", "/photos/4.jpeg",
    "/photos/5.jpeg", "/photos/6.jpeg", "/photos/7.jpeg", "/photos/8.jpeg",
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

// 1. LOGIC HUJAN CAPYBARA (True Centered & Balanced)
  const renderFallingCapybaras = () => {
    // FREKUENSI JATUH: Gw naikin jadi 60 biar makin padet!
    const capyCounts = 60; 

    return [...Array(capyCounts)].map((_, i) => {
      // Range: 10vw sampe 90vw (Biar kirinya gak kosong, tapi tetep fokus tengah)
      const randomX = 10 + (Math.random() * 80);

      return (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0,
            y: -200, 
            left: `${randomX}vw`, 
            x: "-50%", // TRIK KUNCI: Biar gambarnya center di titik koordinatnya
            rotate: Math.random() * 360,
            scale: Math.random() * 0.4 + 0.6 
          }}
          animate={{ 
            opacity: [0, 1, 1, 0],
            y: (typeof window !== 'undefined' ? window.innerHeight : 1000) + 200,
            rotate: Math.random() * 360 * 4,
          }}
          transition={{ 
            duration: Math.random() * 3 + 5, 
            delay: Math.random() * 15, 
            repeat: Infinity, 
            ease: "linear",
          }}
          // Tambahin w-screen dan left-0 buat mastiin container-nya full layar
          className="fixed top-0 left-0 w-screen h-screen z-50 pointer-events-none select-none"
        >
          <Image 
            src="/capybara-removebg.png" 
            alt="Capy Centered" 
            width={100} 
            height={100} 
            className="drop-shadow-lg object-contain" 
          />
        </motion.div>
      );
    });
  };

  // 2. LOGIC CONFETTI LOOPING
  useEffect(() => {
    if (isSurprise) {
      const frame = () => {
        confetti({
          particleCount: 1,
          angle: 60,
          spread: 35,
          origin: { x: 0, y: 0.8 },
          colors: ['#FFC0CB', '#FF69B4'],
          scalar: 0.6,
        });
        confetti({
          particleCount: 1,
          angle: 120,
          spread: 35,
          origin: { x: 1, y: 0.8 },
          colors: ['#FFC0CB', '#FF69B4'],
          scalar: 0.6,
        });
        if (isSurprise) requestAnimationFrame(frame);
      };
      frame();
    }
  }, [isSurprise]);

  const handleNoHover = () => {
    const randomX = Math.random() * 300 - 150;
    const randomY = Math.random() * 300 - 150;
    setNoButtonPos({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play blocked", e));
    }
    confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
    setIsSurprise(true);
  };

  if (!mounted) return null;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF5F7] p-6 relative">
      <audio ref={audioRef} loop>
        <source src="/ultah.mp3" type="audio/mpeg" />
      </audio>

      {isSurprise && renderFallingCapybaras()}

      <AnimatePresence mode="wait">
        {!isSurprise ? (
          <motion.div key="question" exit={{ opacity: 0, scale: 0.9 }} className="z-10 text-center flex flex-col items-center">
            <motion.div 
              animate={{ y: [0, -20, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} 
              className="mb-4"
            >
              {/* 1. Capybara GEDE (naik ke 450) */}
              <Image 
                src="/capybara-removebg.png" 
                alt="Capybara Invitation" 
                width={450} 
                height={450} 
                className="drop-shadow-2xl object-contain" 
              />
            </motion.div>
            
            {/* 2. Tulisan Kepi menyatu dengan warna teks utama */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 max-w-md">
              Aloo bebeeeee Kepi mau ngasih liat sesuatuuu
            </h1>

            <div className="flex flex-col sm:flex-row gap-6 items-center justify-center relative min-h-[150px] w-full">
              <button 
                onClick={handleYesClick} 
                className="px-12 py-4 bg-pink-500 text-white rounded-full font-bold text-xl shadow-lg hover:bg-pink-600 transition-all z-20 hover:scale-110"
              >
                MAU LIAT!
              </button>
              <motion.button 
                animate={{ x: noButtonPos.x, y: noButtonPos.y }} 
                transition={{ type: "spring", stiffness: 200, damping: 10 }} 
                onMouseEnter={handleNoHover} 
                className="px-10 py-4 bg-white text-gray-300 rounded-full font-semibold text-lg border-2 border-gray-100 shadow-sm"
              >
                Gak mau
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="surprise" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="z-10 text-center flex flex-col items-center w-full max-w-6xl py-10">
            <h2 className="text-5xl md:text-7xl font-extrabold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-violet-500 italic tracking-tight py-4 leading-tight">
              Happy Birthday! 🎂
            </h2>
            <div className="flex flex-wrap justify-center gap-6 mb-16 relative">
              {photos.map((src, index) => (
                <motion.div key={index} initial={{ opacity: 0, rotate: index % 2 === 0 ? -5 : 5 }} animate={{ opacity: 1, rotate: index % 2 === 0 ? -3 : 3 }} transition={{ delay: index * 0.15 }} whileHover={{ rotate: 0, scale: 1.05, zIndex: 100 }} className="bg-white p-3 pb-12 shadow-2xl border border-pink-100 w-[250px]">
                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-50">
                    <Image src={src} alt={`Memory ${index}`} fill className="object-cover" />
                  </div>
                  <p className="mt-4 font-mono text-gray-400 text-xs uppercase tracking-widest">Bebe  #{index + 1}</p>
                </motion.div>
              ))}
            </div>
            <div className="max-w-2xl bg-white/90 p-10 rounded-[2rem] shadow-2xl border border-pink-50 z-20 relative backdrop-blur-sm">
              <p className="text-xl text-gray-700 leading-relaxed font-medium">
                Bebeee selamat ulang tahun yahhhh, selamat kepalanya udah ada 2 sekaranggggg. Terimakasih sudah mau menemani aku selama 2 tahunn xixixi. semoga di umur kamu yang ke 20 ini kamu bisa semakin dewasa, sayang sama aku, mama, papa trs juga sehat selaluu. Maaf yaa aku ga pinter yapping soal beginian hihihi lovyuu sengg
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}