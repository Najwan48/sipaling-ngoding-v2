function AboutAndResume() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-8 md:px-16 py-24 bg-portfolio-cream text-portfolio-dark">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

        {/* ================= KOLOM KIRI (7/12) ================= */}
        <div className="lg:col-span-7 space-y-16">

          {/* Perkenalan / About Me */}
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-serif font-black tracking-tight leading-none">
              Hello, <br /> I'm Najwan !
            </h2>
            <p className="text-lg leading-relaxed text-neutral-700 max-w-xl">
              Saya adalah seorang mahasiswa Teknik Informatika (Kelas Karyawan) yang berfokus pada pengembangan web, coding, dan sistem informasi. Memiliki pengalaman profesional di bidang operasional Front Office dan juga industri F&B. Saya senang memecahkan masalah dengan cara yang logis, praktis, dan mencari solusi digital yang paling fungsional.
            </p>
            <div className="inline-block">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center bg-portfolio-orange text-portfolio-dark font-bold px-6 py-3 rounded-xl border-2 border-portfolio-dark shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] transition-all"
              >
                linkedin.com/in/najwan
              </a>
            </div>
          </div>

          {/* Bagian Education */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-black tracking-tight border-b-4 border-portfolio-green pb-2 inline-block">
              Education
            </h3>
            <div className="relative border-l-4 border-portfolio-green pl-6 space-y-8 ml-2">
              <div className="relative">
                <div className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-portfolio-orange border-2 border-portfolio-dark" />
                <span className="text-sm font-bold text-portfolio-green">2023 - Present</span>
                <h4 className="text-xl font-bold">Teknik Informatika (S1)</h4>
                <p className="text-sm text-neutral-600">Universitas • Kelas Karyawan</p>
              </div>
            </div>
          </div>

          {/* Bagian Experience */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-black tracking-tight border-b-4 border-portfolio-green pb-2 inline-block">
              Experience
            </h3>
            <div className="relative border-l-4 border-portfolio-green pl-6 space-y-8 ml-2">
              <div className="relative">
                <div className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-portfolio-orange border-2 border-portfolio-dark" />
                <span className="text-sm font-bold text-portfolio-green">2025 - Present</span>
                <h4 className="text-xl font-bold">Front Office Staff</h4>
                <p className="text-sm text-neutral-600">Mengelola operasional harian, administrasi, dan sistem pelayanan pelanggan.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-portfolio-orange border-2 border-portfolio-dark" />
                <span className="text-sm font-bold text-portfolio-green">2024 - 2025</span>
                <h4 className="text-xl font-bold">Store Storefront Staff</h4>
                <p className="text-sm text-neutral-600">Fore Coffee (Jakarta) • Mengelola pelayanan pelanggan, operasional outlet, dan manajemen stok secara simultan sambil menempuh pendidikan.</p>
              </div>
            </div>
          </div>

        </div>

        {/* ================= KOLOM KANAN (5/12) ================= */}
        <div className="lg:col-span-5 space-y-12">

          {/* Card Informasi Kontak (Gaya Neo-Brutalisme Kotak Hitam) */}
          <div className="bg-portfolio-dark text-portfolio-cream p-6 rounded-2xl space-y-4 border-2 border-portfolio-dark shadow-[8px_8px_0px_0px_rgba(252,163,17,1)]">
            <h3 className="text-2xl font-serif font-bold tracking-tight text-portfolio-orange">Contact Details</h3>
            <div className="space-y-3 text-sm">
              <p>📍 <span className="text-neutral-400">Location:</span> Jakarta / Bogor, Indonesia</p>
              <p>✉️ <span className="text-neutral-400">Email:</span> <a href="mailto:najwan@example.com" className="hover:text-portfolio-orange underline">najwan@example.com</a></p>
              <div className="pt-2 border-t border-neutral-800 flex flex-col space-y-1.5 font-mono text-xs">
                <a href="https://github.com/Najwan48" target="_blank" rel="noreferrer" className="hover:text-portfolio-orange transition-colors flex items-center space-x-1">
                  <span>GitHub ➔</span>
                </a>
                <a href="https://www.instagram.com/_naajwan?igsh=MTM0bnl4ZWk0YXMydQ%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="hover:text-portfolio-orange transition-colors flex items-center space-x-1">
                  <span>Instagram ➔</span>
                </a>
                <a href="https://www.tiktok.com/@forgetinwaves?_r=1&_t=ZS-97xqCQHR1bL" target="_blank" rel="noreferrer" className="hover:text-portfolio-orange transition-colors flex items-center space-x-1">
                  <span>TikTok ➔</span>
                </a>
              </div>
            </div>
          </div>

          {/* Elemen Teks Outlined Besar "RESUME" sebagai pemanis background */}
          <div className="hidden lg:block pointer-events-none select-none my-4">
            <span className="text-7xl font-serif font-black tracking-widest text-transparent stroke-2 text-stroke-dark opacity-10 block">RESUME</span>
            <span className="text-7xl font-serif font-black tracking-widest text-transparent stroke-2 text-stroke-dark opacity-10 block mt-2">RESUME</span>
          </div>

          {/* Technical Skills */}
          <div id="resume" className="space-y-6">
            <h3 className="text-3xl font-serif font-black tracking-tight border-b-4 border-portfolio-orange pb-2 inline-block">
              Technical Skills
            </h3>

            <div className="space-y-4">
              <h4 className="font-bold text-portfolio-green">Development Tools & Tech</h4>
              <div className="flex flex-wrap gap-2">
                {['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'PHP', 'SQL / MySQL', 'GIS Tools'].map((skill) => (
                  <span key={skill} className="bg-portfolio-green text-portfolio-cream text-xs font-semibold px-3 py-1.5 rounded-lg border border-portfolio-dark shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-4">
            <h4 className="font-bold text-portfolio-green">Languages</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="border-2 border-portfolio-dark/20 p-3 rounded-xl bg-white/50">
                <p className="font-bold text-sm">Indonesia</p>
                <p className="text-xs text-neutral-500">Native / Bilingual</p>
              </div>
              <div className="border-2 border-portfolio-dark/20 p-3 rounded-xl bg-white/50">
                <p className="font-bold text-sm">English</p>
                <p className="text-xs text-neutral-500">Professional / Conversational</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutAndResume;