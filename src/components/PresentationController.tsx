import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, RotateCcw, Settings, Repeat, Clock } from 'lucide-react';

interface PresentationControllerProps {
  slides: React.ReactNode[];
  slideTitles: string[];
  slideDurations?: number[];
  defaultSpeed?: number;
  autoStart?: boolean;
  loop?: boolean;
}

export function PresentationController({ 
  slides, 
  slideTitles, 
  slideDurations,
  defaultSpeed = 5000,
  autoStart = true,
  loop = true 
}: PresentationControllerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoStart);
  const [speed, setSpeed] = useState(defaultSpeed);
  const [showControls, setShowControls] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isLooping, setIsLooping] = useState(loop);

  // Get current slide duration (either custom or default speed)
  const getCurrentSlideDuration = () => {
    return slideDurations ? (slideDurations[currentSlide] || speed) : speed;
  };

  // Auto-advance slides
  useEffect(() => {
    if (!isPlaying) return;

    const currentDuration = getCurrentSlideDuration();
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const nextSlide = (prev + 1);
        if (nextSlide >= slides.length) {
          if (isLooping) {
            return 0; // Loop back to first slide
          } else {
            setIsPlaying(false); // Stop playing if not looping
            return prev;
          }
        }
        return nextSlide;
      });
      setProgress(0);
    }, currentDuration);

    return () => clearInterval(interval);
  }, [isPlaying, currentSlide, slideDurations, speed, slides.length, isLooping]);

  // Progress bar animation
  useEffect(() => {
    if (!isPlaying) return;

    const currentDuration = getCurrentSlideDuration();
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const increment = 100 / (currentDuration / 100);
        return prev + increment >= 100 ? 0 : prev + increment;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [isPlaying, currentSlide, slideDurations, speed]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  }, [slides.length]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const restart = () => {
    setCurrentSlide(0);
    setProgress(0);
    setIsPlaying(true);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlay();
          break;
        case 'ArrowRight':
          nextSlide();
          break;
        case 'ArrowLeft':
          prevSlide();
          break;
        case 'KeyR':
          restart();
          break;
        case 'Escape':
          setShowControls(!showControls);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [nextSlide, prevSlide, showControls]);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 overflow-hidden">
      {/* Slide Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {slides[currentSlide]}
        </motion.div>
      </AnimatePresence>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-black/30 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
          style={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Slide Indicator */}
      <div className="fixed top-4 right-4 text-white/70 text-sm z-50 bg-black/50 px-3 py-1 rounded-full backdrop-blur">
        {currentSlide + 1} / {slides.length}
      </div>

      {/* Current Slide Title */}
      <motion.div
        key={currentSlide}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-4 left-4 text-white z-50 bg-black/50 px-4 py-2 rounded-lg backdrop-blur"
      >
        <h2 className="text-lg font-semibold">{slideTitles[currentSlide]}</h2>
      </motion.div>

      {/* Controls */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50"
          >
            <div className="bg-black/70 backdrop-blur-lg rounded-lg p-4 flex items-center gap-4 border border-white/10">
              {/* Current Slide Duration Display */}
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Clock size={16} />
                <span>{(getCurrentSlideDuration() / 1000)}s</span>
              </div>

              {/* Loop Toggle */}
              <button
                onClick={() => setIsLooping(!isLooping)}
                className={`flex items-center gap-2 text-sm px-3 py-1 rounded transition-colors ${
                  isLooping 
                    ? 'bg-cyan-600 text-white' 
                    : 'text-white/70 hover:text-white border border-white/20 hover:border-white/40'
                }`}
              >
                <Repeat size={16} />
                Loop
              </button>

              {/* Speed Control */}
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Settings size={16} />
                <select
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="bg-transparent border border-white/20 rounded px-2 py-1 text-white text-sm focus:outline-none focus:border-cyan-400"
                >
                  <option value={10000} className="bg-gray-800">10s</option>
                  <option value={15000} className="bg-gray-800">15s</option>
                  <option value={20000} className="bg-gray-800">20s</option>
                  <option value={30000} className="bg-gray-800">30s</option>
                  <option value={45000} className="bg-gray-800">45s</option>
                  <option value={60000} className="bg-gray-800">60s</option>
                </select>
              </div>

              {/* Main Controls */}
              <button
                onClick={prevSlide}
                className="text-white/70 hover:text-white transition-colors p-2 hover:bg-white/10 rounded"
              >
                <SkipBack size={20} />
              </button>

              <button
                onClick={togglePlay}
                className="text-white bg-cyan-600 hover:bg-cyan-500 transition-colors p-3 rounded-full"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>

              <button
                onClick={nextSlide}
                className="text-white/70 hover:text-white transition-colors p-2 hover:bg-white/10 rounded"
              >
                <SkipForward size={20} />
              </button>

              <button
                onClick={restart}
                className="text-white/70 hover:text-white transition-colors p-2 hover:bg-white/10 rounded"
              >
                <RotateCcw size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide Navigation */}
      <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-40 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-cyan-400 w-8' 
                : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Instructions */}
      <div className="fixed bottom-4 right-4 text-white/50 text-xs z-40 bg-black/30 p-3 rounded">
        <div className="mb-1 text-white/70 font-semibold">Controls:</div>
        <div>Space: Play/Pause</div>
        <div>← →: Navigate</div>
        <div>R: Restart</div>
        <div>ESC: Toggle Controls</div>
        <div className="mt-2 text-white/40">
          {isLooping ? '🔄 Looping enabled' : '⏹️ Single playthrough'}
        </div>
      </div>
    </div>
  );
}