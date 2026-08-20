"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

// --- KAMUS ANIMASI (WALK CYCLE 2D SESUAI REFERENSI GAMBAR) ---
// Kecepatan lari (0.5 detik). Jika ingin dia jalan lebih santai, ubah ke 0.8 atau 1.0
const walkSpeed = 0.5; 

const bodyVariants = {
  idle: { y: 0, rotate: 0 },
  vibing: { 
    y: [0, -3, 0, -3, 0], 
    rotate: [0, -2, 0, 2, 0], 
    transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" } 
  },
  scared: { 
    // Badan turun saat kaki mengangkang (menyerap beban), naik saat kaki lurus di tengah
    y: [4, -2, 4, -2, 4], 
    rotate: 5, 
    transition: { repeat: Infinity, duration: walkSpeed, ease: "easeInOut" } 
  }
};

const leftArmVariants = {
  idle: { rotate: 0 },
  vibing: { 
    rotate: [0, -15, 0, 15, 0], 
    transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" } 
  },
  scared: { 
    // Tangan berayun berlawanan arah dengan kaki
    rotate: [-35, 0, 35, 0, -35], 
    transition: { repeat: Infinity, duration: walkSpeed, ease: "easeInOut" } 
  }
};

const rightArmVariants = {
  idle: { rotate: 0 },
  vibing: { 
    rotate: [0, 15, 0, -15, 0], 
    transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" } 
  },
  scared: { 
    rotate: [35, 0, -35, 0, 35], 
    transition: { repeat: Infinity, duration: walkSpeed, ease: "easeInOut" } 
  }
};

const leftLegVariants = {
  idle: { rotate: 0 },
  vibing: { 
    rotate: [0, 20, 0, -20, 0], 
    transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" } 
  },
  scared: { 
    // Siklus Kaki: Depan -> Tengah -> Belakang -> Tengah -> Depan
    rotate: [40, 0, -40, 0, 40], 
    transition: { repeat: Infinity, duration: walkSpeed, ease: "easeInOut" } 
  }
};

const rightLegVariants = {
  idle: { rotate: 0 },
  vibing: { 
    rotate: [0, -20, 0, 20, 0], 
    transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" } 
  },
  scared: { 
    // Siklus Kaki Berlawanan: Belakang -> Tengah -> Depan -> Tengah -> Belakang
    rotate: [-40, 0, 40, 0, -40], 
    transition: { repeat: Infinity, duration: walkSpeed, ease: "easeInOut" } 
  }
};

export default function BmoCharacter() {
  const [isMediaMode, setIsMediaMode] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [showVolumeOverlay, setShowVolumeOverlay] = useState(false);
  const [currentVolume, setCurrentVolume] = useState(1.0);
  
  const [bmoExpression, setBmoExpression] = useState('idle');
  const [positionX, setPositionX] = useState(0);
  
  const targetXRef = useRef(0);
  const volumeTimeoutRef = useRef(null);
  const audioRef = useRef(null);
  const isInitialized = useRef(false);

  // Daftar Musik
  const playlist = [
    { name: "Lofi Chill", url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3" },
    { name: "Ambient Rain", url: "https://cdn.pixabay.com/download/audio/2021/08/04/audio_0625c1539c.mp3" },
    { name: "Jazz Focus", url: "https://cdn.pixabay.com/download/audio/2022/11/22/audio_febc508520.mp3" }
  ];

  // Inisialisasi Posisi Awal
  useEffect(() => {
    if (!isInitialized.current && typeof window !== 'undefined') {
      const startX = window.innerWidth > 1000 ? window.innerWidth - 300 : window.innerWidth - 200;
      setPositionX(startX);
      targetXRef.current = startX;
      isInitialized.current = true;
    }
  }, []);

  // Logika Menghindar Kursor
  useEffect(() => {
    const handleMouseMove = (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const bmoCenterX = targetXRef.current + 80; 
      const bmoTopY = window.innerHeight - 280; 

      const threshold = 280; 
      const isIntentToClick = mouseY > bmoTopY + 40; 

      const distance = Math.sqrt(
        Math.pow(mouseX - bmoCenterX, 2) + Math.pow(mouseY - bmoTopY, 2)
      );

      if (distance < threshold && !isIntentToClick) {
        setBmoExpression('scared');

        const pushDirection = mouseX > bmoCenterX ? -350 : 350; 
        let newX = targetXRef.current + pushDirection;
        
        const minX = 20;
        const maxX = window.innerWidth - 180;

        if (newX > maxX) newX = targetXRef.current - 400; 
        else if (newX < minX) newX = targetXRef.current + 400; 

        newX = Math.max(minX, Math.min(newX, maxX));

        targetXRef.current = newX;
        setPositionX(newX);

      } else {
        if (distance > threshold + 30 && bmoExpression === 'scared') {
          setBmoExpression(isMediaMode ? 'vibing' : 'idle');
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [bmoExpression, isMediaMode]);


  // Logika Kontrol Volume & Media
  const triggerVolumeOverlay = (newVol) => {
    setCurrentVolume(newVol);
    setShowVolumeOverlay(true);
    if (volumeTimeoutRef.current) clearTimeout(volumeTimeoutRef.current);
    volumeTimeoutRef.current = setTimeout(() => setShowVolumeOverlay(false), 1500);
  };

  const handleVolumeUp = () => {
    if (audioRef.current) {
      const newVol = Math.min(audioRef.current.volume + 0.1, 1.0);
      audioRef.current.volume = newVol;
      triggerVolumeOverlay(newVol);
    }
  };

  const handleVolumeDown = () => {
    if (audioRef.current) {
      const newVol = Math.max(audioRef.current.volume - 0.1, 0.0);
      audioRef.current.volume = newVol;
      triggerVolumeOverlay(newVol);
    }
  };

  const handlePlayPause = () => {
    if (!isMediaMode) {
      setIsMediaMode(true);
      setBmoExpression('vibing');
      if (audioRef.current) audioRef.current.play().catch(e => console.log(e));
    } else {
      setIsMediaMode(false);
      setBmoExpression('idle');
      if (audioRef.current) audioRef.current.pause();
    }
  };

  const handleNext = () => {
    const nextIndex = (currentTrackIndex + 1) % playlist.length;
    setCurrentTrackIndex(nextIndex);
    if (isMediaMode && audioRef.current) setTimeout(() => audioRef.current.play().catch(e => console.log(e)), 100);
  };

  const handlePrev = () => {
    const prevIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    setCurrentTrackIndex(prevIndex);
    if (isMediaMode && audioRef.current) setTimeout(() => audioRef.current.play().catch(e => console.log(e)), 100);
  };

  return (
    <motion.div
        animate={{ x: positionX }}
        transition={{ type: "spring", stiffness: 220, damping: 25, mass: 0.8 }}
        className="absolute bottom-0 pointer-events-auto" 
        style={{ originX: 0.5, originY: 1 }}
    >
        <motion.svg 
          variants={bodyVariants}
          animate={bmoExpression}
          style={{ originX: 0.5, originY: 1, filter: "drop-shadow(0px 10px 15px rgba(0,0,0,0.5))" }}
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 300 450" 
          width="160"  
          height="240"
        >
        <foreignObject x="0" y="0" width="1" height="1">
            <audio ref={audioRef} src={playlist[currentTrackIndex].url} loop preload="auto" />
        </foreignObject>

        {/* --- LENGAN KIRI --- */}
        <motion.g variants={leftArmVariants} animate={bmoExpression} style={{ transformOrigin: "20px 120px" }}>
          <path d="M 40 180 Q -10 150 20 100" fill="none" stroke="#375551" strokeWidth="12" strokeLinecap="round" />
          <path d="M 20 100 L 10 90 M 20 100 L 15 85 M 20 100 L 30 85" fill="none" stroke="#375551" strokeWidth="4" strokeLinecap="round" />
        </motion.g>

        {/* --- LENGAN KANAN --- */}
        <motion.g variants={rightArmVariants} animate={bmoExpression} style={{ transformOrigin: "280px 120px" }}>
          <path d="M 260 180 Q 310 150 280 100" fill="none" stroke="#375551" strokeWidth="12" strokeLinecap="round" />
          <path d="M 280 100 L 290 90 M 280 100 L 285 85 M 280 100 L 270 85" fill="none" stroke="#375551" strokeWidth="4" strokeLinecap="round" />
        </motion.g>

        {/* --- KAKI KIRI --- */}
        <motion.g variants={leftLegVariants} animate={bmoExpression} style={{ transformOrigin: "90px 360px" }}>
          <path d="M 100 360 Q 90 420 50 400" fill="none" stroke="#375551" strokeWidth="12" strokeLinecap="round" />
        </motion.g>

        {/* --- KAKI KANAN --- */}
        <motion.g variants={rightLegVariants} animate={bmoExpression} style={{ transformOrigin: "210px 360px" }}>
          <path d="M 200 360 Q 210 390 180 430" fill="none" stroke="#375551" strokeWidth="12" strokeLinecap="round" />
        </motion.g>

        <rect x="40" y="60" width="220" height="300" rx="20" fill="#5DC3AD" stroke="#1B3A36" strokeWidth="6" />
        <text x="-230" y="65" transform="rotate(-90)" fontFamily="monospace" fontWeight="900" fontSize="28" fill="#1B3A36" letterSpacing="4">BMO</text>
        <rect id="layar-bmo" x="65" y="90" width="170" height="115" rx="15" fill="#D8F2C5" stroke="#1B3A36" strokeWidth="5" />
        
        {/* --- LOGIKA LAYAR BMO --- */}
        {showVolumeOverlay ? (
            <foreignObject x="70" y="95" width="160" height="105">
            <div style={{ width: '100%', height: '100%', borderRadius: '10px', backgroundColor: '#1B3A36', color: '#F8D435', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontWeight: 'bold' }}>
                <div style={{ fontSize: '14px', marginBottom: '8px' }}>VOLUME</div>
                <div style={{ fontSize: '24px' }}>{Math.round(currentVolume * 100)}%</div>
            </div>
            </foreignObject>
        ) : !isMediaMode ? (
            <g id="wajah-ai">
                {bmoExpression === 'scared' ? (
                    <>
                        {/* Wajah Panik */}
                        <circle cx="115" cy="130" r="10" fill="#1B3A36" />
                        <circle cx="185" cy="130" r="10" fill="#1B3A36" />
                        <circle cx="150" cy="165" r="8" fill="#1B3A36" />
                    </>
                ) : (
                    <>
                        {/* Wajah Idle */}
                        <circle cx="115" cy="135" r="7" fill="#1B3A36" />
                        <circle cx="185" cy="135" r="7" fill="#1B3A36" />
                        <path d="M 125 155 Q 150 180 175 155" fill="none" stroke="#1B3A36" strokeWidth="6" strokeLinecap="round" />
                    </>
                )}
            </g>
        ) : (
            <foreignObject x="70" y="95" width="160" height="105">
            <div style={{ width: '100%', height: '100%', borderRadius: '10px', backgroundColor: '#1B3A36', color: '#D8F2C5', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', padding: '10px', textAlign: 'center' }}>
                <div style={{ fontSize: '10px', marginBottom: '4px', opacity: 0.8 }}>NOW PLAYING</div>
                <div style={{ fontSize: '12px', fontWeight: 'bold' }}>{playlist[currentTrackIndex].name}</div>
                <div style={{ fontSize: '9px', marginTop: '8px', color: '#36D6E7' }}>♪ Audio Active ♪</div>
            </div>
            </foreignObject>
        )}

        {/* --- TOMBOL FISIK KONTROL --- */}
        <rect x="110" y="220" width="80" height="6" rx="3" fill="#1B3A36" />
        <path d="M 75 250 h 10 v -10 h 10 v 10 h 10 v 10 h -10 v 10 h -10 v -10 h -10 z" fill="#F8D435" stroke="#1B3A36" strokeWidth="4" strokeLinejoin="round" style={{ cursor: "pointer" }} onClick={handleVolumeUp} />
        <rect x="75" y="295" width="30" height="10" rx="3" fill="#F8D435" stroke="#1B3A36" strokeWidth="4" style={{ cursor: "pointer" }} onClick={handleVolumeDown} />
        <polygon points="175,240 190,265 160,265" fill="#36D6E7" stroke="#1B3A36" strokeWidth="4" strokeLinejoin="round" style={{ cursor: "pointer" }} onClick={handleNext} />
        <rect x="210" y="255" width="24" height="24" rx="4" fill="#42D151" stroke="#1B3A36" strokeWidth="4" style={{ cursor: "pointer" }} onClick={handlePrev} />
        <circle cx="195" cy="315" r="22" fill="#EA4159" stroke="#1B3A36" strokeWidth="4" style={{ cursor: "pointer" }} onClick={handlePlayPause} />
        
        {/* Slot Bawah */}
        <circle cx="120" cy="350" r="4" fill="#1B3A36" />
        <circle cx="180" cy="350" r="4" fill="#1B3A36" />
        </motion.svg>
    </motion.div>
  );
}