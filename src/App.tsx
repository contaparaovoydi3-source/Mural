/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, FormEvent, useRef } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  Sparkles, 
  Heart, 
  LogOut, 
  X, 
  Flower, 
  Check,
  AlertCircle,
  ArrowRight,
  BookOpen,
  Play,
  Pause,
  Music,
  Quote,
  Camera,
  RotateCcw,
  Image as ImageIcon
} from "lucide-react";

export default function App() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(() => {
    // Check if previously unlocked in this session
    return sessionStorage.getItem("mural_unlocked") === "true";
  });
  const [error, setError] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);
  const [showNewspaper, setShowNewspaper] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const [showUltimateMessage, setShowUltimateMessage] = useState(false);
  const [showPoem, setShowPoem] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showFinalJournal, setShowFinalJournal] = useState(false);
  const [showUltimatePoem, setShowUltimatePoem] = useState(false);
  const [showFullscreenImage, setShowFullscreenImage] = useState(false);
  const [activeFullscreenImageIndex, setActiveFullscreenImageIndex] = useState<number | null>(null);
  const finalAudioRef = useRef<HTMLAudioElement | null>(null);
  const [isFinalAudioPlaying, setIsFinalAudioPlaying] = useState(false);
  const ultimateAudioRef = useRef<HTMLAudioElement | null>(null);
  const [isUltimateAudioPlaying, setIsUltimateAudioPlaying] = useState(false);

  const galleryImages = [
    {
      url: "https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/Screenshot_2026-07-08-16-25-35-321_com.miui.gallery-edit.jpg",
      caption: "A partir dessa obra, pude conhecer o seu talento, conhecer suas capacidades"
    },
    {
      url: "https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/Screenshot_2026-07-08-16-26-07-936_com.miui.gallery-edit.jpg",
      caption: "Aqui só tive certeza do seu potencial, nunca duvide do que você é capaz"
    },
    {
      url: "https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/IMG_20260708_160856.jpg",
      caption: "Aqui pude ver que se eu não me entregar da forma que você espera que eu me entregue, nunca terei resultado, mesmo não sendo nosso primeiro desenho junto, vale por milhares."
    },
    {
      url: "https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/SKY_20250803_173106.jpg",
      caption: "Como no sky, desejo alcançar o céu com você"
    },
    {
      url: "https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/IMG-20260707-WA0039.jpg",
      caption: "como um lobo, irei te proteger com unhas e dentes"
    },
    {
      url: "https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/file_000000001148720eb8e32c85612aba70.png",
      caption: "Como em um sonho, ter você e nossos três monstrinhos se tornou algo unique e verdadeiro, eu te amo mais que tudo."
    }
  ];
  
  // Audio Player states using Supabase hosted MP3
  const audioUrl = "https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/meu_lindo_girassol.mp3";
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Focus input on load
  useEffect(() => {
    if (!isUnlocked) {
      const input = document.getElementById("password-input");
      if (input) input.focus();
    }
  }, [isUnlocked]);

  // Sync HTML5 Audio element play/pause state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch((err) => {
        console.error("Audio playback error:", err);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  // Sync Final Audio element play/pause state
  useEffect(() => {
    const audio = finalAudioRef.current;
    if (!audio) return;

    if (isFinalAudioPlaying) {
      audio.play().catch((err) => {
        console.error("Final audio playback error:", err);
        setIsFinalAudioPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isFinalAudioPlaying]);

  // Handle transition to final journal: pause main audio and play final audio
  useEffect(() => {
    if (showFinalJournal && !showUltimatePoem) {
      setIsPlaying(false);
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const timer = setTimeout(() => {
        setIsFinalAudioPlaying(true);
      }, 400);
      return () => clearTimeout(timer);
    } else {
      setIsFinalAudioPlaying(false);
      if (finalAudioRef.current) {
        finalAudioRef.current.pause();
      }
    }
  }, [showFinalJournal, showUltimatePoem]);

  // Sync Ultimate Audio element play/pause state
  useEffect(() => {
    const audio = ultimateAudioRef.current;
    if (!audio) return;

    if (isUltimateAudioPlaying) {
      audio.play().catch((err) => {
        console.error("Ultimate audio playback error:", err);
        setIsUltimateAudioPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isUltimateAudioPlaying]);

  // Handle transition to ultimate poem: pause final audio and play ultimate audio
  useEffect(() => {
    if (showUltimatePoem) {
      setIsPlaying(false);
      setIsFinalAudioPlaying(false);
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (finalAudioRef.current) {
        finalAudioRef.current.pause();
      }
      const timer = setTimeout(() => {
        setIsUltimateAudioPlaying(true);
      }, 400);
      return () => clearTimeout(timer);
    } else {
      setIsUltimateAudioPlaying(false);
      if (ultimateAudioRef.current) {
        ultimateAudioRef.current.pause();
      }
    }
  }, [showUltimatePoem]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (finalAudioRef.current) {
        finalAudioRef.current.pause();
      }
      if (ultimateAudioRef.current) {
        ultimateAudioRef.current.pause();
      }
    };
  }, []);

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    const correctPassword = "12062026";
    
    if (password === correctPassword) {
      setIsUnlocked(true);
      sessionStorage.setItem("mural_unlocked", "true");
      setError("");
    } else {
      setError("Senha incorreta. Tente novamente! ❤️");
      setIsShaking(true);
      // Reset shaking state after animation
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    setShowSurprise(false);
    setShowNewspaper(false);
    setShowLetter(false);
    setShowFinalMessage(false);
    setShowUltimateMessage(false);
    setShowPoem(false);
    setShowGallery(false);
    setShowFinalJournal(false);
    setShowUltimatePoem(false);
    setShowFullscreenImage(false);
    setActiveFullscreenImageIndex(null);
    setIsPlaying(false);
    setIsFinalAudioPlaying(false);
    setIsUltimateAudioPlaying(false);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    if (finalAudioRef.current) {
      finalAudioRef.current.currentTime = 0;
    }
    if (ultimateAudioRef.current) {
      ultimateAudioRef.current.currentTime = 0;
    }
    setPassword("");
    sessionStorage.removeItem("mural_unlocked");
  };

  const handleGoToStart = () => {
    setShowNewspaper(false);
    setShowLetter(false);
    setShowFinalMessage(false);
    setShowUltimateMessage(false);
    setShowPoem(false);
    setShowGallery(false);
    setShowFinalJournal(false);
    setShowUltimatePoem(false);
    setIsPlaying(false);
    setIsFinalAudioPlaying(false);
    setIsUltimateAudioPlaying(false);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    if (finalAudioRef.current) {
      finalAudioRef.current.currentTime = 0;
    }
    if (ultimateAudioRef.current) {
      ultimateAudioRef.current.currentTime = 0;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff5f5] via-[#fffbf7] to-[#f5fbfd] flex flex-col justify-between overflow-hidden relative font-sans text-stone-800">
      
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-pink-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-amber-50/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[40%] right-[10%] w-[30vw] h-[30vw] bg-sky-100/40 rounded-full blur-3xl pointer-events-none" />

      {/* Header (Minimal branding) */}
      <header className="p-6 flex justify-between items-center z-10 w-full max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <Flower className="w-5 h-5 text-rose-400" />
          <span className="font-serif italic text-lg tracking-wide text-rose-800/80">O Pequeno Mural</span>
        </motion.div>

        {isUnlocked && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-stone-500 hover:text-rose-600 transition-colors bg-white/60 hover:bg-rose-50/80 rounded-full shadow-xs border border-stone-100 cursor-pointer"
            onClick={handleLock}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            id="btn-sair"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sair</span>
          </motion.button>
        )}
      </header>

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center p-6 z-10 w-full max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            /* PASSWORD ENTRY SCREEN */
            <motion.div
              key="lock-screen"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                y: 0,
                x: isShaking ? [-8, 8, -6, 6, -3, 3, 0] : 0
              }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-rose-100/50 shadow-xl shadow-rose-900/5 flex flex-col items-center"
              id="card-lock"
            >
              <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center mb-6 border border-rose-100 shadow-inner">
                <Lock className="w-7 h-7 text-rose-400" />
              </div>

              <h2 className="font-serif text-2xl text-stone-800 text-center font-semibold mb-2">
                Área Reservada
              </h2>
              <p className="text-stone-500 text-sm text-center mb-8 max-w-[280px]">
                Por favor, insira a senha especial para destrancar este momento.
              </p>

              <form onSubmit={handleUnlock} className="w-full space-y-4">
                <div className="relative">
                  <input
                    id="password-input"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Digite a senha..."
                    className="w-full px-5 py-3.5 bg-stone-50/50 border border-stone-200/80 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all text-center tracking-[0.2em] font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors p-1 cursor-pointer"
                    id="btn-toggle-password"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 justify-center text-xs text-rose-600 font-medium"
                    id="msg-erro"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-rose-400 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white font-medium rounded-2xl shadow-lg shadow-rose-200/50 transition-all hover:shadow-xl hover:shadow-rose-300/40 cursor-pointer flex items-center justify-center gap-2 mt-2"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  id="btn-entrar"
                >
                  <span>Entrar</span>
                  <Unlock className="w-4 h-4" />
                </motion.button>
              </form>
            </motion.div>
          ) : (
            /* MAIN UNLOCKED SCREEN */
            <motion.div
              key="main-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="w-full flex flex-col items-center justify-center"
              id="main-app"
            >
              <AnimatePresence mode="wait">
                {!showSurprise ? (
                  /* BUTTON STATE */
                  <motion.div
                    key="trigger-button"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center"
                    id="container-botão"
                  >
                    <p className="text-stone-400 text-sm mb-6 font-serif italic text-center">
                      Toque para revelar a surpresa
                    </p>

                    {/* Central Pulsing Surprise Button */}
                    <motion.button
                      onClick={() => setShowSurprise(true)}
                      className="relative w-40 h-40 rounded-full bg-gradient-to-br from-rose-400 to-amber-300 p-[3px] shadow-2xl shadow-rose-200/80 cursor-pointer flex items-center justify-center focus:outline-none"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      id="btn-central-surpresa"
                    >
                      {/* Outer pulse decoration */}
                      <div className="absolute inset-0 rounded-full bg-rose-400/20 blur-xl animate-pulse scale-110 pointer-events-none" />

                      {/* Inner circle */}
                      <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center gap-2 transition-colors hover:bg-rose-50/50">
                        <motion.div
                          animate={{ 
                            scale: [1, 1.15, 1],
                            rotate: [0, 5, -5, 0]
                          }}
                          transition={{ 
                            repeat: Infinity, 
                            duration: 3, 
                            ease: "easeInOut" 
                          }}
                        >
                          <Sparkles className="w-12 h-12 text-rose-400" />
                        </motion.div>
                        <span className="text-xs font-serif italic tracking-wide text-stone-600">Abrir</span>
                      </div>
                    </motion.button>
                  </motion.div>
                ) : !showNewspaper ? (
                  /* SURPRISE CARD STATE */
                  <motion.div
                    key="surprise-revealed"
                    initial={{ opacity: 0, scale: 0.7, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.7, y: -40 }}
                    transition={{ type: "spring", damping: 20, stiffness: 100 }}
                    className="w-full bg-white p-8 rounded-3xl border border-rose-100 shadow-2xl relative flex flex-col justify-between"
                    id="mural-revelado"
                  >
                    {/* Decorative Top Pin */}
                    <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 flex flex-col items-center">
                      <div className="w-3 h-3 bg-rose-400 rounded-full shadow-md" />
                      <div className="w-1 h-4 bg-stone-300 rounded-full -mt-1 shadow-inner" />
                    </div>

                    {/* Close Button */}
                    <button
                      onClick={() => {
                        setShowSurprise(false);
                        setShowNewspaper(false);
                      }}
                      className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 transition-colors p-1.5 hover:bg-stone-50 rounded-full cursor-pointer"
                      id="btn-fechar"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div className="text-center py-4">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.2, 1] }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="flex justify-center mb-5"
                      >
                        <div className="w-14 h-14 bg-rose-50 rounded-full flex items-center justify-center border border-rose-100 shadow-sm">
                          <Heart className="w-6 h-6 text-rose-500 fill-rose-500/20" />
                        </div>
                      </motion.div>

                      {/* Main Surprise Message */}
                      <motion.h1
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="font-serif text-3xl md:text-4xl text-stone-800 leading-tight font-bold tracking-tight mb-4 animate-fade-in"
                        id="mensagem-surpresa"
                      >
                        Bem-vinda ao pequeno mural
                      </motion.h1>

                      {/* Accent text */}
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-stone-500 text-sm italic font-serif"
                      >
                        Um espaço simples, mas repleto de boas vibrações e carinho para você. ✨
                      </motion.p>
                    </div>

                    {/* Cute decorative footer ribbon */}
                    <div className="mt-2 pt-4 border-t border-rose-50 flex items-center justify-center gap-1.5 text-xs text-rose-400 font-medium">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Criado especialmente para você</span>
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>

                    {/* Continue Button */}
                    <motion.button
                      onClick={() => setShowNewspaper(true)}
                      className="w-full mt-6 py-4 bg-gradient-to-r from-rose-400 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white font-medium rounded-2xl shadow-lg shadow-rose-200/50 hover:shadow-xl hover:shadow-rose-300/40 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      id="btn-continuar"
                    >
                      <span>Continuar</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </motion.div>
                ) : !showLetter ? (
                  /* VINTAGE NEWSPAPER STATE */
                  <motion.div
                    key="newspaper-view"
                    initial={{ opacity: 0, scale: 0.95, rotate: -0.5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.95, rotate: 0.5 }}
                    transition={{ type: "spring", damping: 22, stiffness: 110 }}
                    className="w-full bg-[#faf7f0] p-6 sm:p-8 rounded-3xl border-4 border-[#eae3d2] shadow-2xl relative text-stone-900 selection:bg-rose-100"
                    id="pagina-jornal"
                  >
                    {/* Newspaper Header */}
                    <div className="text-center space-y-2 border-b-2 border-stone-800 pb-3 mb-5">
                      <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 font-sans font-bold flex justify-between px-1">
                        <span>Edição Especial</span>
                        <span>Ano 2026</span>
                      </div>
                      <h1 className="font-serif text-3xl font-extrabold uppercase tracking-tight text-stone-900 border-y-4 border-double border-stone-800 py-1.5 flex items-center justify-center gap-2">
                        <BookOpen className="w-6 h-6 text-stone-800" />
                        O Pequeno Mural
                      </h1>
                      <div className="text-[9px] uppercase tracking-wider text-stone-600 font-sans font-semibold flex justify-center px-1">
                        <span className="text-rose-600">Amor & Fé</span>
                      </div>
                    </div>

                    {/* Headline section */}
                    <div className="space-y-4">
                      <div className="text-center">
                        <span className="inline-block bg-stone-900 text-[#faf7f0] text-[10px] font-bold px-2 py-0.5 uppercase tracking-widest mb-3 rounded-xs">
                          Última Hora
                        </span>
                        <h2 className="font-serif text-xl sm:text-2xl font-bold leading-tight tracking-tight text-stone-900 text-center uppercase">
                          “EXTRA, EXTRA! Não existe nada mais puro e verdadeiro do que aquilo que se sente pelo coração inteiro.”
                        </h2>
                      </div>

                      {/* Double divider line */}
                      <div className="w-full border-t-2 border-b border-stone-800/20 py-0.5 my-4" />

                      {/* Main bible quote section */}
                      <div className="font-serif text-stone-800 space-y-4 leading-relaxed text-justify">
                        <div className="relative pl-5 border-l-2 border-rose-400">
                          <span className="absolute left-0 top-0 text-3xl font-serif text-rose-300 font-bold leading-none">“</span>
                          <p className="text-sm sm:text-base italic text-stone-800 first-letter:text-3xl first-letter:font-bold first-letter:text-stone-900 first-letter:mr-1 first-letter:float-left">
                            E afirmo a vocês que isto também é verdade: todas as vezes que dois de vocês que estão na terra pedirem a mesma coisa em oração, isso será feito pelo meu Pai, que está no céu. Pois onde dois ou três estão juntos em meu nome, eu estou ali com eles.
                          </p>
                        </div>

                        {/* Scripture citation formatted elegantly */}
                        <div className="text-right pt-2">
                          <span className="font-serif font-bold text-[11px] tracking-wider uppercase text-stone-600 border-t border-stone-200 pt-1">
                            — Mateus 18: 19-20
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Newspaper decorative footer stamp */}
                    <div className="mt-6 pt-3 border-t-2 border-double border-stone-800 flex justify-between items-center text-stone-500 text-[9px] uppercase font-sans font-bold">
                      <span>Vol. I • Nº 01</span>
                      <span className="flex items-center gap-1 text-rose-500">
                        <Heart className="w-3 h-3 fill-rose-500" /> Confirmado pelo Céu
                      </span>
                    </div>

                    {/* Navigation back and continue buttons styled vintage-style */}
                    <div className="mt-6 flex gap-3 w-full justify-center">
                      <button
                        onClick={() => setShowNewspaper(false)}
                        className="flex-1 px-4 py-2.5 text-[11px] uppercase tracking-wider text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200/80 rounded-xl transition-all border border-stone-200/60 font-semibold cursor-pointer"
                        id="btn-voltar-jornal"
                      >
                        Voltar
                      </button>
                      <button
                        onClick={() => setShowLetter(true)}
                        className="flex-1 px-5 py-2.5 text-[11px] uppercase tracking-wider text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-all border border-rose-600/20 font-bold cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                        id="btn-continuar-jornal"
                      >
                        <span>Continuar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : !showFinalMessage ? (
                  /* LOVE LETTER & AUDIO PLAYER STATE */
                  <motion.div
                    key="letter-view"
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -30 }}
                    transition={{ type: "spring", damping: 25, stiffness: 120 }}
                    className="w-full bg-[#fdfbf7] p-6 sm:p-8 rounded-3xl border-2 border-rose-200 shadow-2xl relative flex flex-col max-h-[82vh] overflow-y-auto ring-8 ring-rose-50/50"
                    id="mural-carta-amor"
                  >
                    {/* Floating decorative absolute elements */}
                    <div className="absolute top-3 left-3 text-rose-200/60 pointer-events-none text-xs">✿</div>
                    <div className="absolute top-3 right-3 text-rose-200/60 pointer-events-none text-xs">✿</div>

                    {/* Header icon and title */}
                    <div className="text-center mb-6">
                      <div className="inline-flex p-3 bg-rose-100/60 rounded-full border border-rose-200/40 mb-2 shadow-xs">
                        <Heart className="w-5 h-5 text-rose-500 fill-rose-500/30" />
                      </div>
                      <h2 className="font-serif italic text-2xl text-rose-900 font-semibold tracking-wide">Uma Melodia para Você</h2>
                      <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-rose-300 to-transparent mx-auto mt-1" />
                    </div>

                    {/* Premium Audio Player Box */}
                    <LoveLetterAudioPlayer 
                      audioRef={audioRef} 
                      isPlaying={isPlaying} 
                      setIsPlaying={setIsPlaying} 
                    />

                    {/* Scrollable Letter Body */}
                    <div className="space-y-6 text-stone-700 font-serif leading-relaxed text-justify text-sm sm:text-base selection:bg-rose-100 pr-1">
                      <div className="relative pt-2">
                        <Quote className="absolute -top-1 -left-2 w-8 h-8 text-rose-100 rotate-180 -z-10" />
                        <p className="text-stone-700 whitespace-pre-line leading-relaxed tracking-wide italic font-serif">
                          "Meu amor, eu estive preso há muito tempo em minhas próprias correntes, meus próprios medos e pesadelos. Durante muito tempo estive sozinho, caminhando em uma trilha às cegas, sempre desejando, orando... E, de repente, no fim daquele caminho, pude ver um ponto de luz. Esse ponto que me atraiu foi onde encontrei a paz que eu tanto precisava: o carinho, a força e a vontade de seguir em frente.

                          Sem essa luz, eu não seria capaz de me encontrar, nem de ver o quanto eu estava perdido. Desde que você, minha luz, apareceu, eu não me lembro mais do que é estar no fundo do poço, nem o que é cair e ser derrotado, porque você sempre me levanta.

                          Quando me sinto quebrado, você sempre me conserta... Você me lembra quem eu sou de verdade. Graças a você, pude me reerguer e continuar lutando com toda a minha garra e determinação. Você representa na minha vida esse símbolo perfeito de recomeço e, sem você ao meu lado, eu jamais seria capaz de me encontrar."
                        </p>
                      </div>

                      {/* Accent floral divider */}
                      <div className="flex justify-center items-center gap-3 py-2">
                        <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-rose-200" />
                        <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
                        <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-rose-200" />
                      </div>

                      {/* Bible Verse Box (Without "Versículo de Hoje" title) */}
                      <div className="bg-[#fffcf5]/90 border border-amber-100 rounded-2xl p-6 text-center shadow-xs relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-2 h-full bg-amber-200/50" />
                        <p className="text-sm sm:text-base text-amber-900 italic leading-relaxed mb-4 font-serif">
                          "Depois o Senhor disse: Não é bom que o homem viva sozinho. Vou fazer para ele alguém que o ajude como se fosse a sua outra metade."
                        </p>
                        <span className="font-sans font-bold text-[10px] tracking-widest text-amber-700 block uppercase">
                          — Gênesis 2:18
                        </span>
                      </div>
                    </div>

                    {/* Back and Continue Buttons of Letter */}
                    <div className="mt-8 pt-4 border-t border-rose-100 flex gap-3 w-full justify-center">
                      <button
                        onClick={() => {
                          setShowLetter(false);
                          setIsPlaying(false);
                        }}
                        className="flex-1 px-4 py-2.5 text-[11px] uppercase tracking-wider text-stone-500 hover:text-stone-800 bg-stone-100 hover:bg-stone-200/80 rounded-xl transition-all border border-stone-200/60 font-semibold cursor-pointer"
                        id="btn-voltar-carta"
                      >
                        Voltar
                      </button>
                      <button
                        onClick={() => setShowFinalMessage(true)}
                        className="flex-1 px-5 py-2.5 text-[11px] uppercase tracking-wider text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-all border border-rose-600/20 font-bold cursor-pointer flex items-center justify-center gap-1 shadow-sm animate-pulse"
                        id="btn-continuar-carta"
                      >
                        <span>Continuar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : !showUltimateMessage ? (
                  /* FINAL ROMANTIC MESSAGE STATE */
                  <motion.div
                    key="final-message-view"
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -30 }}
                    transition={{ type: "spring", damping: 25, stiffness: 120 }}
                    className="w-full bg-[#fff0f3] p-6 sm:p-8 rounded-3xl border-2 border-rose-200 shadow-2xl relative flex flex-col max-h-[82vh] overflow-y-auto ring-8 ring-rose-100/40"
                    id="mural-mensagem-final"
                  >
                    {/* Floating decorative absolute elements */}
                    <div className="absolute top-3 left-3 text-rose-300 pointer-events-none text-xs">♥</div>
                    <div className="absolute top-3 right-3 text-rose-300 pointer-events-none text-xs">♥</div>

                    {/* Header */}
                    <div className="text-center mb-6">
                      <div className="inline-flex p-3 bg-rose-200/50 rounded-full border border-rose-300/40 mb-2 shadow-xs">
                        <Heart className="w-5 h-5 text-rose-600 fill-rose-600" />
                      </div>
                      <h2 className="text-xl sm:text-2xl text-rose-900 font-bold tracking-wide font-sans">
                        Meu Universo Inteiro
                      </h2>
                      <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mt-1" />
                    </div>

                    {/* Scrollable Letter Body - Clean Sans-Serif font as requested ("Sem fonte nas letras") */}
                    <div className="space-y-6 text-stone-800 font-sans leading-relaxed text-justify text-sm sm:text-base selection:bg-rose-200/60 pr-1">
                      <p>
                        Foi através dos seus olhos que encontrei meu universo, e através dos seus lábios que pude pensar nas mais sinceras melodias. Errei... Errei muito com você. Te fiz chorar, te fiz ficar irritada, brava, magoada. Me culpo todos os dias, me arrependo de cada frase não dita, de cada atitude não tomada.
                      </p>

                      {/* Poetry Block 1 */}
                      <div className="bg-white/40 border border-rose-200/50 rounded-xl p-4 italic text-center text-rose-800 my-2 font-sans font-medium text-xs sm:text-sm shadow-xs">
                        <p className="mb-1">"Se o vento sopra frio lá fora,</p>
                        <p className="mb-1">Em seu peito encontro o meu calor.</p>
                        <p className="mb-1">O tempo passa e o mundo chora,</p>
                        <p>Mas nós sorrimos sob a bênção do amor."</p>
                      </div>

                      <p>
                        Mas hoje, mais que nunca posso ver que Deus está estendendo sua mão, porque hoje, mais que nunca, eu amo você com todo meu corpo, alma e coração. Você me dá esperança, esperança de que esse mundo pode ser bonito, de que mesmo eu errando, posso continuar me esforçando para ser melhor. Através dos seus abraços, encontrei o porto que meu coração precisava ancorar.
                      </p>

                      <p>
                        Depois do nosso primeiro oi, do nosso primeiro beijo, nosso primeiro desenho, nosso primeiro contato... Jamais esquecerei a primeira vez que disse estar orgulhosa de mim, a primeira vez que o seu <strong>"eu acredito que você consegue"</strong> me deu forças para mover o mundo.
                      </p>

                      {/* Poetry Block 2 */}
                      <div className="bg-white/40 border border-rose-200/50 rounded-xl p-4 italic text-center text-rose-800 my-2 font-sans font-medium text-xs sm:text-sm shadow-xs">
                        <p className="mb-1">"Doce misterio que nos conduz,</p>
                        <p className="mb-1">Dois corações que se tornam um só.</p>
                        <p className="mb-1">Você é a minha mais bela luz,</p>
                        <p>O laço forte que nunca dá nó."</p>
                      </div>

                      <p>
                        A primeira vez que orei, que desejei mais que nunca ter você por perto, te encontrar. Penso em nosso casamento, nossos monstrinhos... Alcançar algo que ninguém nunca pôde, te mostrar o que nunca pude. Te amar intensamente, e através desse pequeno desabafo, venho dizer que hoje... Mais que nunca, estou alcançando seu coração.
                      </p>

                      {/* Heart Line Divider */}
                      <div className="flex justify-center items-center gap-2 py-2">
                        <span className="h-[1px] w-12 bg-rose-200" />
                        <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                        <span className="h-[1px] w-12 bg-rose-200" />
                      </div>

                      {/* Specified Bible Verse Box */}
                      <div className="bg-white/60 border border-rose-200 rounded-2xl p-5 text-center shadow-xs">
                        <p className="text-xs sm:text-sm text-rose-900 italic leading-relaxed mb-3 font-sans font-semibold">
                          "Acima de tudo, amem sinceramente uns aos outros, pois o amor perdoa muitos pecados."
                        </p>
                        <span className="font-sans font-bold text-[10px] tracking-widest text-rose-700 block uppercase">
                          — 1 Pedro 4:8
                        </span>
                      </div>
                    </div>

                    {/* Back and Continue Buttons of Final Message */}
                    <div className="mt-8 pt-4 border-t border-rose-100 flex gap-3 w-full justify-center">
                      <button
                        onClick={() => {
                          setShowFinalMessage(false);
                        }}
                        className="flex-1 px-4 py-2.5 text-[11px] uppercase tracking-wider text-stone-500 hover:text-stone-800 bg-white hover:bg-stone-50 rounded-xl transition-all border border-stone-200/60 font-semibold cursor-pointer"
                        id="btn-voltar-mensagem-final"
                      >
                        Voltar
                      </button>
                      <button
                        onClick={() => setShowUltimateMessage(true)}
                        className="flex-1 px-5 py-2.5 text-[11px] uppercase tracking-wider text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-all border border-rose-600/20 font-bold cursor-pointer flex items-center justify-center gap-1 shadow-sm animate-pulse"
                        id="btn-continuar-mensagem-final"
                      >
                        <span>Continuar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : !showPoem ? (
                  /* ULTIMATE ROMANTIC MESSAGE STATE */
                  <motion.div
                    key="ultimate-message-view"
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -30 }}
                    transition={{ type: "spring", damping: 25, stiffness: 120 }}
                    className="w-full bg-[#fff5f6] p-6 sm:p-8 rounded-3xl border-2 border-rose-200 shadow-2xl relative flex flex-col max-h-[82vh] overflow-y-auto ring-8 ring-rose-100/50"
                    id="mural-mensagem-ultimate"
                  >
                    {/* Floating decorative absolute elements */}
                    <div className="absolute top-3 left-3 text-rose-300 pointer-events-none text-xs">♥</div>
                    <div className="absolute top-3 right-3 text-rose-300 pointer-events-none text-xs">♥</div>

                    {/* Header */}
                    <div className="text-center mb-6">
                      <div className="inline-flex p-3 bg-rose-200/40 rounded-full border border-rose-300/30 mb-2 shadow-xs">
                        <Sparkles className="w-5 h-5 text-rose-500" />
                      </div>
                      <h2 className="text-xl sm:text-2xl text-rose-900 font-bold tracking-wide font-sans">
                        Nosso Caminho Eterno
                      </h2>
                      <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mt-1" />
                    </div>

                    {/* Scrollable Letter Body - Clean Sans-Serif font as requested ("Sem fonte nas letras") */}
                    <div className="space-y-6 text-stone-800 font-sans leading-relaxed text-justify text-sm sm:text-base selection:bg-rose-200/60 pr-1">
                      <p>
                        É realmente lindo como as coisas podem acontecer, como os ventos sopram. Quando pensei que estava tudo perdido... quando pensei que já não poderia mais ter o seu coração, Deus veio e me mostrou que eu deveria continuar, me esforçar, lutar. Ele me fez entender o que eu precisava fazer para que pudéssemos ser felizes juntos, ter nossa paz. No meio disso, enfrentamos e vamos continuar enfrentando turbulências... porque nada que é bonito vem fácil, e nada que é eterno vem do nada.
                      </p>

                      {/* Poetry Block 1 */}
                      <div className="bg-white/40 border border-rose-200/50 rounded-xl p-4 italic text-center text-rose-800 my-2 font-sans font-medium text-xs sm:text-sm shadow-xs">
                        <p className="mb-1">"O amor não se mede pela distância,</p>
                        <p className="mb-1">Nem se perde nas curvas do caminho.</p>
                        <p className="mb-1">Ele vive com firme constância,</p>
                        <p>E floresce ao sentir o seu carinho."</p>
                      </div>

                      <p>
                        Construir essa estrada com você faz com que cada passo se torne um caminho com propósito, onde o abraço de Cristo se torna o nó de que nossos corpos precisam para estarem juntos. Hoje enfrentamos uma nova etapa... aquilo que começou lá atrás com apenas um "oi", estendeu-se a algo que eu não pude imaginar.
                      </p>

                      <p>
                        Admirar seu olhar, admirar seu sorriso... cada lágrima de agradecimento a Cristo por poder fazer com que eu pudesse presenciar seu calor... o presente mais doce que eu poderia receber, construir tudo isso com você ao meu lado. Mais do que nunca, te amar, cuidar e ter você comigo.
                      </p>

                      {/* Poetry Block 2 */}
                      <div className="bg-white/40 border border-rose-200/50 rounded-xl p-4 italic text-center text-rose-800 my-2 font-sans font-medium text-xs sm:text-sm shadow-xs">
                        <p className="mb-1">"E na doçura de sermos dois,</p>
                        <p className="mb-1">Escrevemos nossa história em oração.</p>
                        <p className="mb-1">O hoje que se estende ao depois,</p>
                        <p>Unidos sob a mesma direção."</p>
                      </div>

                      <p>
                        Com isso, eu digo: não deixe que ninguém tire de você essa luz tão grandiosa que você possui, essa luz tão brilhante... que ninguém tire de você esse anjo que você é. Eu pedi a Deus um anjo, e ele me entregou o mais sincero e puro deles. Eu amo você. E mais que nunca... eu tenho você.
                      </p>

                      {/* Heart Line Divider */}
                      <div className="flex justify-center items-center gap-2 py-2">
                        <span className="h-[1px] w-12 bg-rose-200" />
                        <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                        <span className="h-[1px] w-12 bg-rose-200" />
                      </div>

                      {/* Specified Bible Verse Box */}
                      <div className="bg-white/60 border border-rose-200 rounded-2xl p-5 text-center shadow-xs">
                        <p className="text-xs sm:text-sm text-rose-900 italic leading-relaxed mb-3 font-sans font-semibold">
                          "É melhor haver dois do que um, porque duas pessoas trabalhando juntas podem ganhar muito mais. Se uma delas cai, a outra a ajuda a se levantar. Mas, se alguém está sozinho e cai, fica em má situação porque não tem ninguém que o ajude a se levantar. Se faz frio, dois podem dormir juntos e se esquentar; mas um sozinho, como é que vai se esquentar?"
                        </p>
                        <span className="font-sans font-bold text-[10px] tracking-widest text-rose-700 block uppercase">
                          — Eclesiastes 4:9-11
                        </span>
                      </div>
                    </div>

                    {/* Back and Continue Buttons of Ultimate Message */}
                    <div className="mt-8 pt-4 border-t border-rose-100 flex gap-3 w-full justify-center">
                      <button
                        onClick={() => {
                          setShowUltimateMessage(false);
                        }}
                        className="flex-1 px-4 py-2.5 text-[11px] uppercase tracking-wider text-stone-500 hover:text-stone-800 bg-white hover:bg-stone-50 rounded-xl transition-all border border-stone-200/60 font-semibold cursor-pointer"
                        id="btn-voltar-mensagem-ultimate"
                      >
                        Voltar
                      </button>
                      <button
                        onClick={() => setShowPoem(true)}
                        className="flex-1 px-5 py-2.5 text-[11px] uppercase tracking-wider text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-all border border-rose-600/20 font-bold cursor-pointer flex items-center justify-center gap-1 shadow-sm animate-pulse"
                        id="btn-continuar-mensagem-ultimate"
                      >
                        <span>Continuar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : !showGallery ? (
                  /* FINAL ROMANTIC POEM STATE */
                  <motion.div
                    key="poem-view"
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -30 }}
                    transition={{ type: "spring", damping: 25, stiffness: 120 }}
                    className="w-full bg-[#fff0f3] p-6 sm:p-8 rounded-3xl border-2 border-rose-200 shadow-2xl relative flex flex-col max-h-[82vh] overflow-y-auto ring-8 ring-rose-100/40"
                    id="mural-poema-final"
                  >
                    {/* Floating decorative absolute elements */}
                    <div className="absolute top-3 left-3 text-rose-300 pointer-events-none text-xs">♥</div>
                    <div className="absolute top-3 right-3 text-rose-300 pointer-events-none text-xs">♥</div>

                    {/* Header */}
                    <div className="text-center mb-6">
                      <div className="inline-flex p-3 bg-rose-200/50 rounded-full border border-rose-300/40 mb-2 shadow-xs">
                        <Flower className="w-5 h-5 text-rose-600" />
                      </div>
                      <h2 className="text-xl sm:text-2xl text-rose-900 font-bold tracking-wide font-sans">
                        Nosso Poema de Amor
                      </h2>
                      <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mt-1" />
                    </div>

                    {/* Scrollable Poem Content - Clean Sans-Serif font as requested ("Sem fonte nas letras") */}
                    <div className="space-y-6 text-stone-800 font-sans leading-relaxed text-center text-sm sm:text-base selection:bg-rose-200/60 pr-1 py-2">
                      <div className="space-y-4 italic text-rose-900 font-medium leading-relaxed">
                        <p className="text-base sm:text-lg">No olhar encontrei meu abrigo,</p>
                        <p className="text-base sm:text-lg">No calor do seu abraço, o porto seguro.</p>
                        <p className="text-base sm:text-lg">Caminhar de mãos dadas contigo</p>
                        <p className="text-base sm:text-lg">É ter luz no caminho mais escuro.</p>
                      </div>

                      <div className="flex justify-center items-center gap-2 py-1">
                        <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                      </div>

                      <div className="space-y-4 italic text-rose-800 leading-relaxed">
                        <p className="text-base sm:text-lg">Erramos, sorrimos, choramos,</p>
                        <p className="text-base sm:text-lg">Nas curvas do tempo e da vida.</p>
                        <p className="text-base sm:text-lg">Mas quanto mais nós perdoamos,</p>
                        <p className="text-base sm:text-lg">Mais doce se faz a acolhida.</p>
                      </div>

                      <div className="flex justify-center items-center gap-2 py-1">
                        <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                      </div>

                      <div className="space-y-4 italic text-rose-900 font-semibold leading-relaxed">
                        <p className="text-base sm:text-lg">Deus fez de nós duas metades,</p>
                        <p className="text-base sm:text-lg">Unidas por laços eternos.</p>
                        <p className="text-base sm:text-lg">Vencendo as tempestades,</p>
                        <p className="text-base sm:text-lg">Sob a luz de carinhos fraternos.</p>
                      </div>

                      <div className="flex justify-center items-center gap-2 py-1">
                        <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                      </div>

                      <div className="space-y-4 italic text-rose-800 leading-relaxed">
                        <p className="text-base sm:text-lg">Você é meu girassol mais dourado,</p>
                        <p className="text-base sm:text-lg">O anjo que o céu me enviou.</p>
                        <p className="text-base sm:text-lg">Eternamente estarei ao seu lado,</p>
                        <p className="text-base sm:text-lg">No amor que Deus abençoou.</p>
                      </div>

                      {/* Heart Line Divider */}
                      <div className="flex justify-center items-center gap-2 py-2">
                        <span className="h-[1px] w-12 bg-rose-200" />
                        <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                        <span className="h-[1px] w-12 bg-rose-200" />
                      </div>

                      <p className="text-xs text-rose-700 uppercase tracking-widest font-bold">
                        Para sempre seu, com amor eterno.
                      </p>
                    </div>

                    {/* Back and Continue Buttons of Poem Screen */}
                    <div className="mt-8 pt-4 border-t border-rose-100 flex gap-3 w-full justify-center">
                      <button
                        onClick={() => {
                          setShowPoem(false);
                        }}
                        className="flex-1 px-4 py-2.5 text-[11px] uppercase tracking-wider text-stone-500 hover:text-stone-800 bg-white hover:bg-stone-50 rounded-xl transition-all border border-stone-200/60 font-semibold cursor-pointer"
                        id="btn-voltar-poema"
                      >
                        Voltar
                      </button>
                      <button
                        onClick={() => setShowGallery(true)}
                        className="flex-1 px-5 py-2.5 text-[11px] uppercase tracking-wider text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-all border border-rose-600/20 font-bold cursor-pointer flex items-center justify-center gap-1 shadow-sm animate-pulse"
                        id="btn-continuar-poema"
                      >
                        <span>Continuar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : !showFinalJournal ? (
                  /* GALLERY STATE */
                  <motion.div
                    key="gallery-view"
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -30 }}
                    transition={{ type: "spring", damping: 25, stiffness: 120 }}
                    className="w-full bg-[#fff5f6] p-6 sm:p-8 rounded-3xl border-2 border-rose-200 shadow-2xl relative flex flex-col max-h-[82vh] overflow-y-auto ring-8 ring-rose-100/40"
                    id="mural-galeria-fotos"
                  >
                    {/* Floating decorative absolute elements */}
                    <div className="absolute top-3 left-3 text-rose-300 pointer-events-none text-xs">♥</div>
                    <div className="absolute top-3 right-3 text-rose-300 pointer-events-none text-xs">♥</div>

                    {/* Header */}
                    <div className="text-center mb-6">
                      <div className="inline-flex p-3 bg-rose-200/50 rounded-full border border-rose-300/40 mb-2 shadow-xs">
                        <Camera className="w-5 h-5 text-rose-600 animate-pulse" />
                      </div>
                      <h2 className="text-xl sm:text-2xl text-rose-900 font-bold tracking-wide font-sans">
                        Que tal umas fotos?
                      </h2>
                      <p className="text-xs text-rose-600/95 font-medium mt-1 font-sans">
                        (Deslize para o lado)
                      </p>
                      <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mt-2" />
                    </div>

                    {/* Horizontal slider container for Polaroid Cards */}
                    <div 
                      className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 pr-1 scrollbar-thin scrollbar-thumb-rose-200 scrollbar-track-transparent"
                      id="container-polaroids"
                    >
                      {/* Polaroid Card 1: Preamble */}
                      <div className="min-w-full sm:min-w-[85%] snap-start bg-white p-5 pb-8 rounded-2xl shadow-lg border border-rose-100 flex flex-col justify-between items-center text-center">
                        <div className="w-full aspect-[4/5] bg-[#fffbfb] rounded-xl border border-rose-100 flex flex-col items-center justify-center p-6 relative mb-4">
                          <div className="absolute inset-0 bg-[radial-gradient(#ffe3e8_1px,transparent_1px)] [background-size:16px_16px] opacity-40 rounded-xl" />
                          <div className="p-4 bg-rose-50 rounded-full border border-rose-100 mb-4 z-10 animate-bounce">
                            <Sparkles className="w-10 h-10 text-rose-500" />
                          </div>
                          <h3 className="text-lg font-bold text-rose-900 mb-2 z-10 font-sans">O Início da Nossa Inspiração</h3>
                          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed z-10 max-w-[240px] font-sans">
                            Sempre soube que você era cheia de cores, dons e sorrisos. Mas existiram momentos marcantes onde tudo se tornou ainda mais claro...
                          </p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <p className="text-xs font-semibold text-rose-500 animate-pulse flex items-center gap-1.5 font-sans">
                            <span>Deslize para o lado</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </p>
                          <span className="text-[10px] text-stone-400 font-mono">1 de {galleryImages.length + 1}</span>
                        </div>
                      </div>

                      {/* Polaroid Cards 2 onwards: The Artworks */}
                      {galleryImages.map((img, idx) => (
                        <div key={idx} className="min-w-full sm:min-w-[85%] snap-start bg-white p-5 pb-8 rounded-2xl shadow-lg border border-rose-100 flex flex-col justify-between items-center text-center">
                          <div 
                            className="w-full aspect-[4/5] bg-stone-900 rounded-xl overflow-hidden border border-rose-200 mb-4 relative group flex items-center justify-center cursor-pointer transition-shadow hover:shadow-md"
                            onClick={() => {
                              setActiveFullscreenImageIndex(idx);
                              setShowFullscreenImage(true);
                            }}
                            title="Clique para ver em tela cheia"
                          >
                            <img 
                              src={img.url} 
                              alt={`Obra de Arte ${idx + 1}`} 
                              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-102"
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              decoding="async"
                            />
                            {/* Hover overlay indicator */}
                            <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1.5 text-white p-4">
                              <Sparkles className="w-5 h-5 text-rose-300 animate-pulse" />
                              <span className="text-[11px] font-sans tracking-wide font-semibold bg-rose-600/80 px-3 py-1.5 rounded-full border border-rose-400/30 shadow-sm">
                                Ver em Tela Cheia
                              </span>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <p className="text-xs sm:text-sm text-stone-700 italic font-medium px-2 leading-relaxed font-sans">
                              "{img.caption}"
                            </p>
                            <span className="text-[10px] text-stone-400 font-mono block">{idx + 2} de {galleryImages.length + 1}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Back and Continue buttons of gallery screen */}
                    <div className="mt-8 pt-4 border-t border-rose-100 flex gap-3 w-full justify-center">
                      <button
                        onClick={() => {
                          setShowGallery(false);
                        }}
                        className="flex-1 px-4 py-2.5 text-[11px] uppercase tracking-wider text-stone-500 hover:text-stone-800 bg-white hover:bg-stone-50 rounded-xl transition-all border border-stone-200/60 font-semibold cursor-pointer"
                        id="btn-voltar-galeria"
                      >
                        Voltar
                      </button>
                      <button
                        onClick={() => setShowFinalJournal(true)}
                        className="flex-1 px-5 py-2.5 text-[11px] uppercase tracking-wider text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-all border border-rose-600/20 font-bold cursor-pointer flex items-center justify-center gap-1 shadow-sm animate-pulse"
                        id="btn-continuar-galeria"
                      >
                        <span>Continuar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : !showUltimatePoem ? (
                  /* FINAL JOURNAL STATE */
                  <motion.div
                    key="final-journal-view"
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -30 }}
                    transition={{ type: "spring", damping: 25, stiffness: 120 }}
                    className="w-full bg-[#faf7f0] p-6 sm:p-8 rounded-3xl border-4 border-[#eae3d2] shadow-2xl relative flex flex-col max-h-[82vh] overflow-y-auto ring-8 ring-stone-200/40"
                    id="mural-jornal-final"
                  >
                    {/* Newspaper Header */}
                    <div className="text-center space-y-2 border-b-2 border-stone-800 pb-3 mb-5">
                      <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 font-sans font-bold flex justify-between px-1">
                        <span>Última Edição</span>
                        <span>Edição Especial</span>
                      </div>
                      <h1 className="font-serif text-2xl font-extrabold uppercase tracking-tight text-stone-900 border-y-4 border-double border-stone-800 py-1.5 flex items-center justify-center gap-2">
                        <Sparkles className="w-5 h-5 text-stone-800 animate-pulse" />
                        Crônica Final
                        <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
                      </h1>
                    </div>

                    {/* Title Text of Final Newspaper */}
                    <div className="text-center space-y-3 mb-4">
                      <p className="font-serif text-sm sm:text-base font-bold leading-relaxed tracking-tight text-stone-900 uppercase italic">
                        "Aqui se encerra mais uma edição tão bela que a vida fornece, o jornal de hoje foi para esclarecer que você me faz mover montanhas."
                      </p>
                      <div className="w-full border-t border-dashed border-stone-800/20 my-2" />
                    </div>

                    {/* Centered Image (Polaroid style with click to zoom) */}
                    <div className="flex justify-center my-3">
                      <div 
                        className="bg-white p-3 pb-5 rounded-xl shadow-lg border border-rose-100/50 max-w-[220px] transform hover:scale-103 transition-transform duration-300 cursor-pointer"
                        onClick={() => {
                          setActiveFullscreenImageIndex(-1); // Special value for final image
                          setShowFullscreenImage(true);
                        }}
                        title="Clique para ver em tela cheia"
                      >
                        <div className="aspect-[4/5] bg-stone-900 rounded-lg overflow-hidden border border-rose-200/40 flex items-center justify-center relative group">
                          <img 
                            src="https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/file_00000000bce471f5b93c135490611836.png" 
                            alt="Foto Final" 
                            className="w-full h-full object-contain"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="text-[10px] text-white bg-rose-600/80 px-2.5 py-1 rounded-full border border-rose-400/30">Ampliar</span>
                          </div>
                        </div>
                        <div className="mt-2 text-center text-[9px] font-mono text-stone-400 tracking-wider">Última Página • 2026</div>
                      </div>
                    </div>

                    {/* Dedicated Final Audio Player Block */}
                    <FinalAudioPlayer 
                      finalAudioRef={finalAudioRef} 
                      isFinalAudioPlaying={isFinalAudioPlaying} 
                      setIsFinalAudioPlaying={setIsFinalAudioPlaying} 
                    />

                    {/* Main text content body */}
                    <div className="text-center py-4 border-t border-stone-200/50 space-y-4">
                      <p className="text-stone-700 italic font-sans leading-relaxed text-xs sm:text-sm text-center px-2">
                        "Tudo isso não passa de um pequeno desabafo de alguém que moveria o mundo por você, sem você aqui, nada do que eu possa conquistar hoje seria possível, quero sempre caminhar ao seu lado, te ver sorrir e te amar, voar e com você o mundo conquistar."
                      </p>
                      
                      <p className="text-stone-600 font-sans text-xs italic text-center">
                        Do seu eterno bobo, gentil e morrito
                      </p>
                      
                      <div className="pt-2 flex flex-col items-center justify-center gap-1">
                        <span className="font-serif italic text-2xl text-rose-600 font-semibold tracking-wider">
                          Tayaki
                        </span>
                        <div className="flex items-center gap-1 text-[9px] uppercase tracking-widest text-stone-400 font-mono mt-1">
                          <Heart className="w-3 h-3 fill-rose-500 text-rose-500 animate-pulse" />
                          <span>Para Todo o Sempre</span>
                        </div>
                      </div>
                    </div>

                    {/* Back and Finish buttons of final screen */}
                    <div className="mt-6 pt-4 border-t border-stone-200/50 flex flex-col sm:flex-row gap-3 w-full justify-center items-center">
                      <button
                        onClick={() => {
                          setShowFinalJournal(false);
                        }}
                        className="w-full sm:flex-1 px-5 py-2.5 text-xs font-sans uppercase tracking-widest text-stone-500 hover:text-stone-800 bg-white hover:bg-stone-50 rounded-xl border border-stone-200/50 transition-all cursor-pointer font-bold shadow-xs"
                        id="btn-voltar-final"
                      >
                        Voltar à Galeria
                      </button>

                      <button
                        onClick={() => {
                          setShowUltimatePoem(true);
                        }}
                        className="w-full sm:flex-1 px-5 py-2.5 text-xs font-sans uppercase tracking-widest text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-all border border-rose-600/20 font-bold cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-rose-200 hover:shadow-lg hover:shadow-rose-300 animate-pulse"
                        id="btn-finalizar-jornada"
                      >
                        <span>Finalizar</span>
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* ULTIMATE POEM STATE */
                  <motion.div
                    key="ultimate-poem-view"
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -30 }}
                    transition={{ type: "spring", damping: 25, stiffness: 120 }}
                    className="w-full bg-[#fffcfb] p-6 sm:p-8 rounded-3xl border-2 border-pink-200 shadow-2xl relative flex flex-col max-h-[82vh] overflow-y-auto ring-8 ring-pink-100/40"
                    id="mural-poema-ultimate"
                  >
                    {/* Floating decorative elements */}
                    <div className="absolute top-3 left-3 text-pink-300 pointer-events-none text-xs">♥</div>
                    <div className="absolute top-3 right-3 text-pink-300 pointer-events-none text-xs">♥</div>

                    {/* Header */}
                    <div className="text-center mb-6">
                      <div className="inline-flex p-3 bg-rose-50 rounded-full border border-pink-100 mb-2 shadow-xs">
                        <Sparkles className="w-5 h-5 text-rose-500" />
                      </div>
                      <h2 className="text-xl sm:text-2xl text-rose-950 font-bold tracking-wide font-sans">
                        A Base de Tudo
                      </h2>
                      <p className="text-[10px] text-rose-400 uppercase tracking-widest font-mono mt-1">Nossa Fundação de Amor</p>
                      <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-rose-300 to-transparent mx-auto mt-2" />
                    </div>

                    {/* Dedicated Ultimate Audio Player */}
                    <UltimateAudioPlayer 
                      ultimateAudioRef={ultimateAudioRef} 
                      isUltimateAudioPlaying={isUltimateAudioPlaying} 
                      setIsUltimateAudioPlaying={setIsUltimateAudioPlaying} 
                    />

                    {/* Poem Content - "Escreva o poema a base de tudo. Mantenha fluido" */}
                    <div className="space-y-6 text-stone-800 font-sans leading-relaxed text-center text-sm sm:text-base selection:bg-pink-100 pr-1 py-2">
                      <div className="space-y-4 italic text-rose-950 font-medium leading-relaxed">
                        <p className="text-base sm:text-lg">No princípio de toda nossa história,</p>
                        <p className="text-base sm:text-lg">Havia um plano desenhado pelo Céu.</p>
                        <p className="text-base sm:text-lg">Guardado com carinho na memória,</p>
                        <p className="text-base sm:text-lg">Onde o nosso destino se escreveu.</p>
                      </div>

                      <div className="flex justify-center items-center gap-2 py-1">
                        <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
                      </div>

                      <div className="space-y-4 italic text-rose-900 leading-relaxed">
                        <p className="text-base sm:text-lg">Você é o alicerce mais seguro,</p>
                        <p className="text-base sm:text-lg">A base forte onde construo o amanhã.</p>
                        <p className="text-base sm:text-lg">Luz que dissipa o dia mais escuro,</p>
                        <p className="text-base sm:text-lg">Minha paz constante, doce e sã.</p>
                      </div>

                      <div className="flex justify-center items-center gap-2 py-1">
                        <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
                      </div>

                      <div className="space-y-4 italic text-rose-950 font-medium leading-relaxed">
                        <p className="text-base sm:text-lg">Com Deus firmando os nossos passos,</p>
                        <p className="text-base sm:text-lg">E nossos três monstrinhos a correr,</p>
                        <p className="text-base sm:text-lg">Não há distância que afaste os abraços,</p>
                        <p className="text-base sm:text-lg">Nem tempo que nos impeça de crescer.</p>
                      </div>

                      <div className="flex justify-center items-center gap-2 py-1">
                        <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
                      </div>

                      <div className="space-y-4 italic text-rose-900 font-semibold leading-relaxed">
                        <p className="text-base sm:text-lg">O amor é a base de tudo o que há,</p>
                        <p className="text-base sm:text-lg">O nó perfeito que nos faz um só.</p>
                        <p className="text-base sm:text-lg">Para sempre a sua luz me guiará,</p>
                        <p className="text-base sm:text-lg">No laço eterno que não vira nó.</p>
                      </div>

                      {/* Heart Line Divider */}
                      <div className="flex justify-center items-center gap-2 py-2">
                        <span className="h-[1px] w-12 bg-pink-200" />
                        <Heart className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" />
                        <span className="h-[1px] w-12 bg-pink-200" />
                      </div>

                      <p className="text-xs text-rose-600 uppercase tracking-widest font-bold">
                        Com todo o meu amor, para sempre seu. ❤️
                      </p>
                    </div>

                    {/* Back and Start Over Buttons */}
                    <div className="mt-8 pt-4 border-t border-pink-100 flex flex-col sm:flex-row gap-3 w-full justify-center">
                      <button
                        onClick={() => {
                          setShowUltimatePoem(false);
                        }}
                        className="w-full sm:flex-1 px-4 py-2.5 text-[11px] uppercase tracking-wider text-stone-500 hover:text-stone-800 bg-white hover:bg-stone-50 rounded-xl transition-all border border-stone-200/60 font-semibold cursor-pointer"
                        id="btn-voltar-ultimate"
                      >
                        Voltar
                      </button>

                      <button
                        onClick={handleGoToStart}
                        className="w-full sm:flex-1 px-5 py-2.5 text-[11px] uppercase tracking-wider text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 rounded-xl transition-all font-bold cursor-pointer flex items-center justify-center gap-1 shadow-md hover:scale-102 active:scale-98"
                        id="btn-voltar-inicio"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Voltar ao Início</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Fullscreen Image Viewer Modal */}
      <AnimatePresence>
        {showFullscreenImage && activeFullscreenImageIndex !== null && (
          (() => {
            const isFinalImage = activeFullscreenImageIndex === -1;
            const imageUrl = isFinalImage 
              ? "https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/file_00000000bce471f5b93c135490611836.png"
              : galleryImages[activeFullscreenImageIndex]?.url;
            const imageCaption = isFinalImage
              ? "Tudo isso não passa de um pequeno desabafo de alguém que moveria o mundo por você, sem você aqui, nada do que eu possa conquistar hoje seria possível, quero sempre caminhar ao seu lado, te ver sorrir e te amar, voar e com você o mundo conquistar. Do seu eterno bobo, gentil e morrito"
              : galleryImages[activeFullscreenImageIndex]?.caption;
            const tagLabel = isFinalImage ? "Tayaki" : `Obra de Arte ${activeFullscreenImageIndex + 1}`;

            return (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  setShowFullscreenImage(false);
                  setActiveFullscreenImageIndex(null);
                }}
                className="fixed inset-0 z-50 bg-stone-950/98 backdrop-blur-md flex flex-col items-center justify-center p-4 cursor-zoom-out"
                id="modal-imagem-tela-cheia"
              >
                {/* Close button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowFullscreenImage(false);
                    setActiveFullscreenImageIndex(null);
                  }}
                  className="absolute top-4 right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all border border-white/10 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
                  title="Fechar"
                  id="btn-fechar-fullscreen"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Container for Image & Caption */}
                <motion.div
                  initial={{ scale: 0.95, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: 20 }}
                  transition={{ type: "spring", damping: 25, stiffness: 150 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex flex-col items-center max-w-4xl w-full gap-5 cursor-default"
                >
                  <div className="relative rounded-2xl overflow-hidden border border-rose-300/20 bg-stone-900 shadow-2xl p-1 max-h-[75vh] flex items-center justify-center">
                    <img
                      src={imageUrl}
                      alt={`${tagLabel} em Tela Cheia`}
                      className="max-w-full max-h-[72vh] object-contain rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Romantic Caption */}
                  <div className="text-center px-4 max-w-2xl">
                    <p className="text-sm sm:text-base text-rose-100 italic font-medium leading-relaxed font-sans">
                      "{imageCaption}"
                    </p>
                    <div className="mt-2.5 flex justify-center items-center gap-1.5 text-rose-300/60 text-[10px] tracking-widest uppercase font-bold font-sans">
                      <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-pulse" />
                      <span>{tagLabel}</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })()
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="p-6 text-center z-10 w-full">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-[11px] tracking-wider text-stone-400 uppercase font-medium"
        >
          Feito com carinho • {new Date().getFullYear()}
        </motion.p>
      </footer>

      {/* Global persistent audio elements */}
      {isUnlocked && (
        <>
          <audio
            ref={audioRef}
            src={audioUrl}
            onEnded={() => {
              setIsPlaying(false);
            }}
          />
          <audio
            ref={finalAudioRef}
            src="https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/o_ceu_te_desenhou.mp3"
            onEnded={() => {
              setIsFinalAudioPlaying(false);
            }}
          />
          <audio
            ref={ultimateAudioRef}
            src="https://yhqmnmmrnqdojzrtgdzw.supabase.co/storage/v1/object/public/Audio/Eu%20te%20amo.m4a"
            onEnded={() => {
              setIsUltimateAudioPlaying(false);
            }}
          />
        </>
      )}
    </div>
  );
}

interface LoveLetterAudioPlayerProps {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

function LoveLetterAudioPlayer({ audioRef, isPlaying, setIsPlaying }: LoveLetterAudioPlayerProps) {
  const [localTime, setLocalTime] = useState(0);
  const [localDuration, setLocalDuration] = useState(180);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setLocalTime(Math.floor(audio.currentTime));
    };
    const handleLoadedMetadata = () => {
      setLocalDuration(Math.floor(audio.duration) || 180);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    // Initial values
    setLocalTime(Math.floor(audio.currentTime));
    if (audio.duration) {
      setLocalDuration(Math.floor(audio.duration));
    }

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [audioRef]);

  return (
    <div className="bg-gradient-to-br from-[#fff7f7] to-[#fffefb] border border-rose-200/60 rounded-2xl p-4 mb-6 shadow-xs flex flex-col gap-3.5">
      <div className="flex items-center gap-3.5">
        {/* Interactive Vinyl / Album art spinning */}
        <motion.div 
          className="w-12 h-12 rounded-full bg-stone-900 flex items-center justify-center border-2 border-white shadow-md relative overflow-hidden"
          animate={isPlaying ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        >
          <div className="w-3 h-3 rounded-full bg-rose-100 absolute" />
          <div className="w-10 h-10 rounded-full border border-stone-800" />
          <div className="w-8 h-8 rounded-full border border-stone-700" />
        </motion.div>

        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-stone-800 truncate">Meu Lindo Girassol 🌻</p>
          <p className="text-[10px] text-stone-400 font-medium truncate">Especial para Você • 2026</p>
        </div>

        {/* Animated Equalizer Wave when playing */}
        <div className="flex items-end gap-0.5 h-6 w-8 pb-1">
          {[1, 2, 3, 4, 5].map((bar) => (
            <motion.span
              key={bar}
              className="w-[3px] bg-rose-400 rounded-full"
              animate={isPlaying ? {
                height: ["15%", "95%", "35%", "75%", "15%"]
              } : {
                height: "20%"
              }}
              transition={{
                repeat: Infinity,
                duration: 0.6 + bar * 0.15,
                ease: "easeInOut",
                repeatType: "mirror"
              }}
            />
          ))}
        </div>
      </div>

      {/* Progress Bar & Seconds Display */}
      <div className="space-y-1.5">
        <div className="relative h-1 bg-stone-200/50 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-rose-400 to-amber-400 transition-all duration-300"
            style={{ width: `${localDuration > 0 ? (localTime / localDuration) * 100 : 0}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-stone-400">
          <span>{Math.floor(localTime / 60)}:{String(localTime % 60).padStart(2, '0')}</span>
          <span>{Math.floor(localDuration / 60)}:{String(localDuration % 60).padStart(2, '0')}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center items-center gap-4">
        <button
          onClick={() => {
            if (audioRef.current) {
              audioRef.current.currentTime = 0;
              setLocalTime(0);
            }
          }}
          className="text-[10px] uppercase tracking-wider text-stone-400 hover:text-stone-600 transition-colors cursor-pointer font-bold px-2 py-1"
        >
          Reiniciar
        </button>

        <motion.button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-11 h-11 rounded-full bg-rose-50 hover:bg-rose-600 text-white flex items-center justify-center shadow-md shadow-rose-200 hover:shadow-lg hover:shadow-rose-300 transition-all cursor-pointer"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-white" />
          ) : (
            <Play className="w-5 h-5 fill-white ml-0.5" />
          )}
        </motion.button>

        <span className="text-[10px] text-rose-400 font-sans italic font-medium w-16 text-center select-none">
          {isPlaying ? "Tocando..." : "Mudo"}
        </span>
      </div>
    </div>
  );
}

interface FinalAudioPlayerProps {
  finalAudioRef: React.RefObject<HTMLAudioElement | null>;
  isFinalAudioPlaying: boolean;
  setIsFinalAudioPlaying: (playing: boolean) => void;
}

function FinalAudioPlayer({ finalAudioRef, isFinalAudioPlaying, setIsFinalAudioPlaying }: FinalAudioPlayerProps) {
  const [localTime, setLocalTime] = useState(0);
  const [localDuration, setLocalDuration] = useState(180);

  useEffect(() => {
    const audio = finalAudioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setLocalTime(Math.floor(audio.currentTime));
    };
    const handleLoadedMetadata = () => {
      setLocalDuration(Math.floor(audio.duration) || 180);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    // Initial values
    setLocalTime(Math.floor(audio.currentTime));
    if (audio.duration) {
      setLocalDuration(Math.floor(audio.duration));
    }

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [finalAudioRef]);

  return (
    <div className="bg-gradient-to-br from-[#fffdfa] to-[#fdfaf2] border border-amber-200/50 rounded-2xl p-4 mb-5 shadow-sm flex flex-col gap-3">
      <div className="flex items-center gap-3">
        {/* Interactive spinning record disk */}
        <motion.div 
          className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center border border-white shadow-md relative overflow-hidden shrink-0"
          animate={isFinalAudioPlaying ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-amber-100 absolute" />
          <div className="w-8 h-8 rounded-full border border-stone-800" />
          <div className="w-6 h-6 rounded-full border border-stone-700" />
        </motion.div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-stone-800 truncate">O Céu Te Desenhou 🌻</p>
          <p className="text-[9px] text-stone-400 font-medium truncate">A Trilha Sonora do Nosso Amor</p>
        </div>
        {/* Audio play/pause button */}
        <motion.button
          onClick={() => setIsFinalAudioPlaying(!isFinalAudioPlaying)}
          className="w-9 h-9 rounded-full bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center shadow-xs cursor-pointer shrink-0"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isFinalAudioPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
        </motion.button>
      </div>
      
      {/* Progress slider bar */}
      <div className="space-y-1">
        <div className="relative h-1 bg-stone-200/50 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-400 to-rose-400 transition-all duration-300"
            style={{ width: `${localDuration > 0 ? (localTime / localDuration) * 100 : 0}%` }}
          />
        </div>
        <div className="flex justify-between text-[9px] font-mono text-stone-400">
          <span>{Math.floor(localTime / 60)}:{String(localTime % 60).padStart(2, '0')}</span>
          <span>{Math.floor(localDuration / 60)}:{String(localDuration % 60).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
}

interface UltimateAudioPlayerProps {
  ultimateAudioRef: React.RefObject<HTMLAudioElement | null>;
  isUltimateAudioPlaying: boolean;
  setIsUltimateAudioPlaying: (playing: boolean) => void;
}

function UltimateAudioPlayer({ ultimateAudioRef, isUltimateAudioPlaying, setIsUltimateAudioPlaying }: UltimateAudioPlayerProps) {
  const [localTime, setLocalTime] = useState(0);
  const [localDuration, setLocalDuration] = useState(180);

  useEffect(() => {
    const audio = ultimateAudioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setLocalTime(Math.floor(audio.currentTime));
    };
    const handleLoadedMetadata = () => {
      setLocalDuration(Math.floor(audio.duration) || 180);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    // Initial values
    setLocalTime(Math.floor(audio.currentTime));
    if (audio.duration) {
      setLocalDuration(Math.floor(audio.duration));
    }

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [ultimateAudioRef]);

  return (
    <div className="bg-gradient-to-br from-[#fffaff] to-[#fbfaff] border border-pink-200/50 rounded-2xl p-4 mb-5 shadow-sm flex flex-col gap-3">
      <div className="flex items-center gap-3">
        {/* Interactive spinning record disk */}
        <motion.div 
          className="w-10 h-10 rounded-full bg-rose-950 flex items-center justify-center border border-white shadow-md relative overflow-hidden shrink-0"
          animate={isUltimateAudioPlaying ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-pink-100 absolute" />
          <div className="w-8 h-8 rounded-full border border-rose-900" />
          <div className="w-6 h-6 rounded-full border border-rose-800" />
        </motion.div>
        <div className="flex-1 min-w-0 text-left">
          <p className="text-xs font-bold text-rose-900 truncate">Eu Te Amo ❤️</p>
          <p className="text-[9px] text-rose-400 font-medium truncate">A Voz do Meu Coração</p>
        </div>
        {/* Audio play/pause button */}
        <motion.button
          onClick={() => setIsUltimateAudioPlaying(!isUltimateAudioPlaying)}
          className="w-9 h-9 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center shadow-xs cursor-pointer shrink-0"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isUltimateAudioPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
        </motion.button>
      </div>
      
      {/* Progress slider bar */}
      <div className="space-y-1">
        <div className="relative h-1 bg-stone-200/50 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-rose-400 to-pink-500 transition-all duration-300"
            style={{ width: `${localDuration > 0 ? (localTime / localDuration) * 100 : 0}%` }}
          />
        </div>
        <div className="flex justify-between text-[9px] font-mono text-stone-400">
          <span>{Math.floor(localTime / 60)}:{String(localTime % 60).padStart(2, '0')}</span>
          <span>{Math.floor(localDuration / 60)}:{String(localDuration % 60).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
}
