import React, { useState } from 'react';

function ProjectsAndFooter() {
  // Data proyek simulasi berbasis web & database
  const projects = [
    {
      id: 1,
      title: "PlayShop ID",
      category: "Web Application & Database",
      desc: "Sebuah platform web berbasis database terintegrasi yang dirancang untuk mengelola transaksi, manajemen stok, dan layanan digital secara efisien.",
      tags: ["React.js", "Tailwind CSS", "MySQL", "PHP"]
    },
    {
      id: 2,
      title: "Front Office Management System",
      category: "Internal Tools",
      desc: "Sistem informasi berbasis web untuk digitalisasi pencatatan administrasi harian dan log operasional guna meminimalisir proses manual.",
      tags: ["JavaScript", "SQL", "Tailwind"]
    }
  ];

  // State untuk form interaktif
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Harap isi semua kolom!');
      return;
    }
    // Kirim feedback interaktif (simulasi)
    setStatus('Pesan berhasil terkirim! (Simulasi)');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(''), 4000);
  };

  return (
    <section id="work" className="bg-portfolio-cream text-portfolio-dark border-t-4 border-portfolio-dark">

      {/* ================= PORTFOLIO WORK SECTION ================= */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-portfolio-orange text-2xl">✦</span>
            <h3 className="text-4xl md:text-5xl font-serif font-black tracking-tight mt-1">
              Selected Work
            </h3>
          </div>
          <p className="text-neutral-600 max-w-xs text-sm">
            Beberapa proyek aplikasi web dan sistem basis data yang telah dikembangkan dan diselesaikan dengan fungsionalitas penuh.
          </p>
        </div>

        {/* Grid Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white p-6 rounded-2xl border-2 border-portfolio-dark shadow-[6px_6px_0px_0px_rgba(27,51,34,1)] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[10px_10px_0px_0px_rgba(27,51,34,1)] transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-portfolio-orange bg-portfolio-green px-2.5 py-1 rounded-md">
                  {project.category}
                </span>
                <h4 className="text-2xl font-serif font-black mt-2">{project.title}</h4>
                <p className="text-sm text-neutral-600 leading-relaxed">{project.desc}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-neutral-100">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono font-semibold bg-portfolio-cream border border-portfolio-dark/20 px-2 py-0.5 rounded">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= HOBBIES & INTERESTS SECTION ================= */}
      <div className="bg-portfolio-orange/10 border-t-2 border-portfolio-dark py-16">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <h4 className="text-2xl font-serif font-black tracking-tight mb-8">Hobbies & Interests</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "🏍️", name: "Motorcycle Touring" },
              { icon: "🎮", name: "Competitive Gaming" },
              { icon: "💻", name: "Exploring Tech Mods" },
              { icon: "☕", name: "Coffee Crafting" }
            ].map((hobby, index) => (
              <div key={index} className="bg-portfolio-cream border-2 border-portfolio-dark p-4 rounded-xl flex items-center space-x-3 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_0px_rgba(17,17,17,1)] transition-all cursor-pointer">
                <span className="text-2xl">{hobby.icon}</span>
                <span className="font-bold text-xs md:text-sm">{hobby.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= INTERACTIVE GUESTBOOK SECTION ================= */}
      <div className="border-t-2 border-portfolio-dark py-20 bg-white">
        <div className="max-w-3xl mx-auto px-8">
          <div className="text-center space-y-4 mb-10">
            <span className="text-portfolio-orange text-3xl">✦</span>
            <h4 className="text-3xl md:text-4xl font-serif font-black tracking-tight">Say Hello!</h4>
            <p className="text-sm text-neutral-600">Ada proyek menarik atau ingin berdiskusi? Kirim pesan cepat di bawah ini.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-portfolio-dark">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full bg-portfolio-cream/30 border-2 border-portfolio-dark p-3 rounded-xl focus:outline-none focus:bg-white transition-colors text-sm font-semibold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-portfolio-dark">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Your email"
                  className="w-full bg-portfolio-cream/30 border-2 border-portfolio-dark p-3 rounded-xl focus:outline-none focus:bg-white transition-colors text-sm font-semibold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-portfolio-dark">Message</label>
              <textarea
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="What's on your mind?"
                className="w-full bg-portfolio-cream/30 border-2 border-portfolio-dark p-3 rounded-xl focus:outline-none focus:bg-white transition-colors text-sm font-semibold resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-portfolio-orange text-portfolio-dark font-black py-4 rounded-xl border-2 border-portfolio-dark shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-[0px_0px_0px_0px] transition-all text-sm uppercase tracking-wider"
            >
              Send Message
            </button>

            {status && (
              <div className="p-3 bg-portfolio-green text-portfolio-cream border-2 border-portfolio-dark text-center font-bold rounded-xl text-xs">
                {status}
              </div>
            )}
          </form>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="bg-portfolio-green text-portfolio-cream py-12 px-8 md:px-16 border-t-4 border-portfolio-dark">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h5 className="font-serif font-bold text-xl">Najwan Busaman</h5>
            <p className="text-xs text-portfolio-cream/60 mt-1">Pursuing IT Degree & Web Development Solutions</p>
          </div>

          <div className="flex space-x-6 text-sm font-medium">
            <a href="#about" className="hover:text-portfolio-orange transition-colors">About</a>
            <a href="#resume" className="hover:text-portfolio-orange transition-colors">Resume</a>
            <a href="#work" className="hover:text-portfolio-orange transition-colors">Work</a>
          </div>

          {/* Social Links di Footer */}
          <div className="flex space-x-4 text-xs font-mono">
            <a href="https://github.com/Najwan48" target="_blank" rel="noreferrer" className="hover:text-portfolio-orange transition-colors">GitHub</a>
            <span className="text-portfolio-cream/30">|</span>
            <a href="https://www.instagram.com/_naajwan?igsh=MTM0bnl4ZWk0YXMydQ%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="hover:text-portfolio-orange transition-colors">Instagram</a>
            <span className="text-portfolio-cream/30">|</span>
            <a href="https://www.tiktok.com/@forgetinwaves?_r=1&_t=ZS-97xqCQHR1bL" target="_blank" rel="noreferrer" className="hover:text-portfolio-orange transition-colors">TikTok</a>
          </div>

          <p className="text-xs text-portfolio-cream/40">
            © 2026. Built from scratch with React & Tailwind v4.
          </p>
        </div>
      </footer>

    </section>
  );
}

export default ProjectsAndFooter;