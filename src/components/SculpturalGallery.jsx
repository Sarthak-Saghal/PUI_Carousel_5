import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

const items = [
  { id: 1, title: "Cyber Space", category: "Design", img: "https://i.pinimg.com/1200x/5d/96/aa/5d96aa746ea8416fcc42e220ac8a3190.jpg" },
  { id: 2, title: "Neural Link", category: "Development", img: "https://i.pinimg.com/736x/51/d8/8f/51d88f163ae7d00901a55a15aaff134c.jpg" },
  { id: 3, title: "Deep Mind", category: "AI", img: "https://i.pinimg.com/736x/7f/fa/c9/7ffac9ce83eee98d6410f7f61a5e24ba.jpg" },
  { id: 4, title: "Cloud Flow", category: "Productivity", img: "https://i.pinimg.com/736x/c1/48/9b/c1489bc3f21a08bec5484bbdf690011b.jpg" },
  { id: 5, title: "Abstract VR", category: "Immersive", img: "https://i.pinimg.com/736x/37/58/00/375800d84733e1a314a974f9f27fbccc.jpg" },
  { id: 6, title: "Tech Pulse", category: "Analytics", img: "https://i.pinimg.com/736x/49/19/ab/4919ab54cb4326f6997f8ff3bfed8c41.jpg" },
];

const Card3D = ({ item, index, activeIndex, total, onClick, isMobile }) => {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;

  const abs = Math.abs(diff);
  const spread = isMobile ? 120 : 260;
  const depth = isMobile ? -180 : -380;

  return (
    <motion.div
      initial={{
        x: 0,
        z: -600,
        rotateY: 0,
        scale: 0.6,
        opacity: 0,
      }}
      animate={{
        x: diff * spread,
        z: abs * depth,
        rotateY: diff * (isMobile ? -20 : -45),
        scale: index === activeIndex ? 1.08 : 0.82,
        opacity: 1 - abs * 0.45,
      }}
      transition={{ type: "spring", stiffness: 70, damping: 18 }}
      whileHover={!isMobile ? { scale: 1.15, y: -10 } : {}}
      onClick={() => onClick(index)}
      style={{
        position: "absolute",
        transformStyle: "preserve-3d",
        zIndex: 100 - abs,
      }}
      className="cursor-pointer"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="relative w-40 h-60 sm:w-52 sm:h-80 md:w-64 md:h-96 rounded-[2rem] overflow-hidden bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
      >
        <motion.img
          src={item.img}
          className="w-full h-full object-cover"
          animate={{ scale: index === activeIndex ? 1 : 1.15 }}
          transition={{ duration: 1 }}
        />

        <div className={`absolute inset-0 ${index === activeIndex ? "bg-white/10" : "bg-white/60"}`} />

        <motion.div
          animate={{ opacity: index === activeIndex ? 1 : 0, y: index === activeIndex ? 0 : 20 }}
          className="absolute bottom-0 p-4 sm:p-6"
        >
          <p className="text-indigo-600 text-[9px] sm:text-[10px] tracking-[0.3em] uppercase mb-1">
            {item.category}
          </p>
          <h3 className="text-lg sm:text-xl font-black text-gray-900 italic uppercase">
            {item.title}
          </h3>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default function ExtraordinaryCarousel() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // 🔥 Force first layout animation
  useEffect(() => {
    setIndex((i) => i);
  }, []);

  useEffect(() => {
    if (hovered) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 2800);
    return () => clearInterval(id);
  }, [hovered]);

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-[#f8fafc] via-white to-[#eef2ff] overflow-hidden flex items-center justify-center">

      {/* Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[400px] h-[400px] bg-pink-300/30 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[400px] h-[400px] bg-indigo-300/30 blur-[120px]" />
      </div>

      <div
        className="relative w-full h-[60vh] flex items-center justify-center"
        style={{ perspective: "2000px" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {items.map((item, i) => (
          <Card3D
            key={item.id}
            item={item}
            index={i}
            activeIndex={index}
            total={items.length}
            onClick={setIndex}
            isMobile={isMobile}
          />
        ))}
      </div>

      {/* Dock + CTA */}
      <footer className="absolute bottom-6 sm:bottom-10 flex flex-col items-center gap-6 sm:gap-8 z-30 scale-90 sm:scale-100">

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="flex items-center gap-4 sm:gap-6 px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-white/30 backdrop-blur-2xl border border-white/40 shadow-[0_20px_60px_rgba(0,0,0,0.18)]"
        >
          <button onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}>
            <ChevronLeft size={18} />
          </button>

          <div className="relative flex gap-2">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="absolute top-1/2 -translate-y-1/2 h-2 w-6 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500"
              style={{ left: index * 14 }}
            />
            {items.map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-gray-300" />
            ))}
          </div>

          <button onClick={() => setIndex((i) => (i + 1) % items.length)}>
            <ChevronRight size={18} />
          </button>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative px-10 sm:px-16 py-3 sm:py-4 rounded-full text-white text-xs sm:text-sm tracking-widest font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-[0_15px_40px_rgba(99,102,241,0.4)] overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2 sm:gap-3">
            VIEW PROJECT <Plus size={14} />
          </span>

          <motion.span
            initial={{ x: "-120%" }}
            whileHover={{ x: "120%" }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-white/25 skew-x-12"
          />
        </motion.button>

      </footer>
    </div>
  );
}
