import React, { useState } from 'react';
import { usePortfolioData } from './hooks/usePortfolioData';

export default function App() {
  const [lang, setLang] = useState('es');
  const { content, projects } = usePortfolioData(lang);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 antialiased selection:bg-blue-500/30 font-sans">
      
      {/* BOTÓN DE CAMBIO DE IDIOMA */}
      <div className="fixed top-6 right-6 z-50">
        <button 
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          className="group relative px-4 py-2 bg-slate-900 border border-blue-500/30 rounded-full text-[10px] font-black tracking-widest uppercase hover:border-blue-500 transition-all shadow-2xl overflow-hidden"
        >
          <span className="relative z-10">{lang === 'es' ? 'English 🇺🇸' : 'Español 🇪🇸'}</span>
          <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      </div>

      {/* CABECERA: SERGIO MATESANZ */}
      <header className="max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase mb-6">
          {content.profile}
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none mb-8">
          Sergio <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-blue-600">
            Matesanz.
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 max-w-3xl leading-relaxed font-light">
          {content.subtitle}
        </p>
      </header>

      {/* SECCIÓN DE PROYECTOS */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/5">
        <h2 className="text-xs uppercase tracking-[0.5em] text-slate-600 font-bold mb-16 text-center">
          {content.projectsTitle}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.id} className="group p-8 rounded-[2rem] bg-slate-900/40 border border-slate-800 hover:border-blue-500/40 transition-all duration-500 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{p.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-950 text-slate-500 text-[9px] font-bold rounded-lg uppercase tracking-widest border border-slate-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN DE VALOR TÉCNICO */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center bg-slate-900/20 rounded-[3rem] p-10 border border-white/5">
          <div>
            <h2 className="text-4xl font-bold mb-6 tracking-tight text-blue-400 italic">{content.deepDiveTitle}</h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              {content.deepDiveDesc}
            </p>
          </div>
          <div className="p-8 bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl">
            <pre className="text-xs font-mono text-blue-400/80 leading-relaxed">
              <code>{`// Career Profile
const candidate = {
  name: "Sergio Matesanz",
  role: "Junior Developer",
  status: "2nd Year DAM",
  focus: ["Performance", "Clean Code"]
};`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* FOOTER & QR - Sergio Matesanz */}
      <footer className="max-w-6xl mx-auto px-6 py-40 border-t border-slate-900 text-center relative">
        <h2 className="text-4xl font-bold mb-16 tracking-tight italic">
          {lang === 'es' ? '¿Conectamos para tu próximo proyecto?' : "Let's connect for your next project?"}
        </h2>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex gap-12 text-[10px] font-black tracking-widest text-slate-500 uppercase">
            <a 
              href="https://github.com/Ssergmate/Portfolio.git" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition-colors underline decoration-blue-500/30"
            >
              GITHUB
            </a>
            <a 
              href="https://www.linkedin.com/in/sergio-matesanz-adrados-16a075371/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition-colors underline decoration-blue-500/30"
            >
              LINKEDIN
            </a>
          </div>

          {/* QR INTEGRADO PARA LA FERIA [cite: 11] */}
          <div className="bg-white p-2 rounded-2xl shadow-2xl hover:scale-105 transition-transform">
            <img 
              src="/qr-feria.png" 
              alt="QR Feria de Empleo" 
              className="w-24 h-24 rounded-lg"
            />
            <p className="text-[8px] font-bold text-slate-900 mt-1 uppercase">Scan Demo</p>
          </div>
        </div>
      </footer>
    </div>
  );
}