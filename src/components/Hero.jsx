import { useRef } from "react";
import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion";
import profileImg from "../assets/photo profile.jpeg";

function Hero() {
  const containerRef = useRef(null);

  // 1. Ambil data kecepatan scroll (Velocity) secara real-time
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  // Mengubah kecepatan scroll menjadi efek kemiringan (Skew) elastis untuk frame foto
  const skewVelocity = useTransform(scrollVelocity, [-2000, 2000], [-15, 15]);
  const skewSpring = useSpring(skewVelocity, { stiffness: 100, damping: 10 });

  // 2. Efek Parallax Kedalaman Komponen Teks Depan & Belakang
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Teks dan Ornamen meluncur secara agresif dengan arah silang
  const yTextInverse = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const xMarqueeRight = useTransform(scrollVelocity, [-3000, 3000], [-500, 500]);
  const xSpringMarquee = useSpring(xMarqueeRight, { stiffness: 80, damping: 15 });

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[100vh] bg-portfolio-green text-portfolio-cream px-8 md:px-16 pt-12 pb-32 overflow-hidden rounded-b-[50px] flex flex-col justify-between"
    >
      {/* 📜 BACKGROUND PARALLAX 1: Teks Raksasa Berjalan Dinamis Mengikuti Kecepatan Mouse Scroll */}
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none select-none opacity-20 z-0">
        <motion.div
          style={{ x: xSpringMarquee }}
          className="flex whitespace-nowrap text-[12rem] md:text-[18rem] font-serif font-black tracking-widest text-transparent stroke-2 text-stroke-cream uppercase"
        >
          <span>NEO BRUTALISM ✦ NEO BRUTALISM ✦ NEO BRUTALISM ✦ </span>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full my-auto">

        {/* Kolom Kiri: Judul Utama yang Meluncur ke Atas Secara Terpisah */}
        <motion.div
          style={{ y: yTextInverse }}
          className="flex flex-col space-y-6 z-20"
        >
          <span className="text-portfolio-orange text-5xl">✦</span>
          <h1 className="text-7xl md:text-9xl font-serif font-black tracking-tighter leading-none select-none">
            NAJWAN
          </h1>
          <div className="max-w-sm bg-portfolio-dark/60 border-4 border-portfolio-orange p-6 rounded-2xl shadow-[8px_8px_0px_0px_rgba(17,17,17,1)]">
            <p className="text-base leading-relaxed text-portfolio-cream">
              Information Technology Student. Crafting robust web applications, optimizing databases, and designing high-impact digital experiences.
            </p>
          </div>
        </motion.div>

        {/* Kolom Kanan: Frame Foto yang MELAR & MIRING (Skew) Elastis Saat Di-Scroll */}
        <div className="relative flex justify-center items-center min-h-[500px]">
          <motion.div
            style={{
              skewY: skewSpring,
              y: yTextInverse
            }}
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

      {/* Indikator Bawah */}
      <div className="w-full flex justify-between items-center relative z-10 text-xs font-mono tracking-widest opacity-40">
        <span>[ CLASS TI - 2026 ]</span>
        <span>SCROLL DOWN TO EXPLORE ➔</span>
      </div>
    </section>
  );
}

export default Hero;