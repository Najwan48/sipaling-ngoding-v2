import { useRef } from "react";
import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion";
import { ArrowUpRight, Cpu } from "lucide-react";
import profileImg from "../assets/photo profile.jpeg";
import { Magnetic, ScrambleText } from "./AnimUtils";

function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const skewVelocity = useTransform(scrollVelocity, [-2000, 2000], [-12, 12]);
  const skewSpring = useSpring(skewVelocity, { stiffness: 100, damping: 10 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yTextInverse = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const xMarqueeRight = useTransform(scrollVelocity, [-3000, 3000], [-500, 500]);
  const xSpringMarquee = useSpring(xMarqueeRight, { stiffness: 80, damping: 15 });

  // Konfigurasi variasi gerakan melayang konstan untuk ornamen background
  const floatingAnimation = (duration, delay = 0, xRange = [0, 15, 0], yRange = [0, -20, 0]) => ({
    animate: {
      x: xRange,
      y: yRange,
      rotate: [0, 360],
    },
    transition: {
      duration: duration,
      delay: delay,
      repeat: Infinity,
      ease: "easeInOut",
    }
  });

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[100vh] bg-portfolio-green text-portfolio-cream px-8 md:px-16 pt-12 pb-32 overflow-hidden rounded-b-[50px] flex flex-col justify-between"
    >
      {/* 🧩 EFFECT 3: INFINITE FLOATING ELEMENTS (Puing Ornamen Melayang Asimetris) */}
      <motion.div {...floatingAnimation(6, 0, [0, 20, 0], [0, -30, 0])} className="absolute left-[8%] top-[25%] text-portfolio-orange opacity-20 pointer-events-none text-5xl font-mono">✦</motion.div>
      <motion.div {...floatingAnimation(8, 1, [0, -25, 0], [0, -20, 0])} className="absolute right-[12%] top-[15%] text-portfolio-cream opacity-15 pointer-events-none text-6xl">✕</motion.div>
      <motion.div {...floatingAnimation(7, 0.5, [0, 15, 0], [0, -35, 0])} className="absolute left-[45%] bottom-[15%] text-portfolio-orange opacity-20 pointer-events-none"><Cpu size={40} /></motion.div>
      <motion.div {...floatingAnimation(9, 2, [0, -15, 0], [0, -15, 0])} className="absolute left-[3%] bottom-[30%] text-portfolio-cream opacity-10 pointer-events-none text-7xl font-black">■</motion.div>

      {/* INFINITE MARQUEE BACKGROUND */}
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none select-none opacity-20 z-0">
        <motion.div style={{ x: xSpringMarquee }} className="flex whitespace-nowrap text-[12rem] md:text-[18rem] font-serif font-black tracking-widest text-transparent stroke-2 text-stroke-cream uppercase">
          <span>NEO BRUTALISM ✦ NEO BRUTALISM ✦ NEO BRUTALISM ✦ </span>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full my-auto">

        {/* KOLOM KIRI */}
        <motion.div style={{ y: yTextInverse }} className="flex flex-col space-y-6 z-20">
          <div className="text-portfolio-orange text-5xl">✦</div>

          {/* 🔤 EFFECT 2: TEXT SCRAMBLE HACKER EFFECT */}
          <h1 className="text-7xl md:text-9xl font-serif font-black tracking-tighter leading-none select-none text-portfolio-orange">
            <ScrambleText text="NAJWAN" />
          </h1>

          <div className="max-w-sm bg-portfolio-dark/60 border-4 border-portfolio-orange p-6 rounded-2xl shadow-[8px_8px_0px_0px_rgba(17,17,17,1)] space-y-4">
            <p className="text-base leading-relaxed text-portfolio-cream">
              Information Technology Student. Crafting robust web applications, optimizing databases, and designing high-impact digital experiences.
            </p>

            {/* 🧲 EFFECT 1: MAGNETIC WRAPPER PADA TOMBOL */}
            <div className="pt-2">
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 bg-portfolio-orange text-portfolio-dark px-5 py-3 rounded-xl border-2 border-portfolio-dark font-bold text-sm shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] hover:shadow-none transition-all"
                >
                  View My Works <ArrowUpRight size={18} />
                </a>
              </Magnetic>
            </div>
          </div>
        </motion.div>

        {/* KOLOM KANAN: KOTAK FOTO */}
        <div className="relative flex justify-center items-center min-h-[500px]">
          <motion.div
            style={{ skewY: skewSpring, y: yTextInverse }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 60, damping: 12 }}
            className="relative w-80 h-[28rem] bg-portfolio-orange rounded-3xl overflow-hidden border-4 border-portfolio-dark shadow-[20px_20px_0px_0px_rgba(17,17,17,1)] z-10"
          >
            <img
              src={profileImg}
              alt="Najwan Busaman"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

      </div>

      <div className="w-full flex justify-between items-center relative z-10 text-xs font-mono tracking-widest opacity-40">
        <span>[ CLASS TI - 2026 ]</span>
        <span>SCROLL DOWN TO EXPLORE ➔</span>
      </div>
    </section>
  );
}

export default Hero;