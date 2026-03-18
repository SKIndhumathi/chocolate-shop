"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

export default function ScrollAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const totalFrames = 240;

  // Preload images
  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let count = 0;

      for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        img.src = `/animation-frames/ezgif-frame-${i.toString().padStart(3, "0")}.jpg`;
        img.onload = () => {
          count++;
          setLoadedCount(count);
        };
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    preloadImages();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0-1) to frame index (0-239)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, totalFrames - 1]);

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = images[Math.floor(index)];

    if (canvas && ctx && img) {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Calculate aspect ratio fit
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;
      
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    }
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    renderFrame(latest);
  });

  // Initialize first frame once loaded
  useEffect(() => {
    if (images.length === totalFrames && loadedCount === totalFrames) {
      renderFrame(0);
    }
  }, [images, loadedCount]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderFrame(frameIndex.get());
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, [images, loadedCount]);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full" 
      style={{ height: "400vh" }} // Tall container for long scroll
    >
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full object-cover"
        />
        
        {/* Loading Overlay */}
        {loadedCount < totalFrames && (
          <div className="absolute inset-0 bg-brown-950 flex flex-col items-center justify-center z-50">
            <div className="text-gold font-serif text-2xl mb-4 animate-pulse">Brewing Excellence...</div>
            <div className="w-64 h-1 bg-brown-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gold transition-all duration-300" 
                style={{ width: `${(loadedCount / totalFrames) * 100}%` }}
              />
            </div>
            <div className="text-gold/50 text-[10px] mt-4 uppercase tracking-[0.4em]">
              {Math.round((loadedCount / totalFrames) * 100)}%
            </div>
          </div>
        )}

        {/* Brand Overlay during animation */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
           <div className="text-center space-y-4 opacity-0 transition-opacity duration-1000" style={{ opacity: loadedCount === totalFrames ? 1 : 0 }}>
              <span className="text-gold tracking-[0.8em] uppercase text-[10px] font-black block mb-4">Artisanal Motion</span>
              <h2 className="text-4xl md:text-6xl font-serif text-gold-gradient font-bold drop-shadow-2xl">The Craft of Indulgence</h2>
           </div>
        </div>
      </div>
    </div>
  );
}
