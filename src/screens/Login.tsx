import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Mail, Lock, Globe } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [lang, setLang] = useState(localStorage.getItem('appLang') || "UZ");

  const handleLangChange = (newLang: string) => {
    setLang(newLang);
    localStorage.setItem('appLang', newLang);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate("/onboarding");
  };

  return (
    <div className="flex h-full flex-col bg-surface overflow-hidden relative">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40 grayscale"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=2070&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-surface/60 to-surface" />

      {/* Language Selector */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-2 bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10">
        <button 
          onClick={() => handleLangChange("UZ")}
          className={`px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest transition-all ${lang === 'UZ' ? 'bg-primary text-black' : 'text-white/40 hover:text-white'}`}
        >
          UZ
        </button>
        <button 
          onClick={() => handleLangChange("RU")}
          className={`px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest transition-all ${lang === 'RU' ? 'bg-primary text-black' : 'text-white/40 hover:text-white'}`}
        >
          RU
        </button>
        <button 
          onClick={() => handleLangChange("EN")}
          className={`px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest transition-all ${lang === 'EN' ? 'bg-primary text-black' : 'text-white/40 hover:text-white'}`}
        >
          EN
        </button>
      </div>

      <div className="relative z-10 flex flex-col h-full overflow-y-auto px-7 pt-20 pb-4 no-scrollbar">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <h1 className="text-xs uppercase tracking-widest text-primary mb-1 font-sans">
            {lang === 'UZ' ? "Texnik Kirish" : lang === 'RU' ? "Технический Доступ" : "Technical Access"}
          </h1>
          <h2 className="text-4xl italic-black text-white leading-none">
            ZONIC <span className="text-white/40">{lang === 'UZ' ? "KIRISH" : lang === 'RU' ? "ВХОД" : "Login"}</span>
          </h2>
        </motion.div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <label className="text-white/30 text-[10px] uppercase tracking-[0.2em] ml-1 font-mono">
              01. {lang === 'UZ' ? "ELEKTRON POCHTA" : lang === 'RU' ? "ЭЛЕКТРОННАЯ ПОЧТА" : "AUTH_EMAIL"}
            </label>
            <div className="relative flex items-center group">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[60px] pl-12 pr-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-primary/50 focus:ring-0 outline-none transition-all"
                placeholder={lang === 'UZ' ? "EMAILNI KIRITING" : lang === 'RU' ? "ВВЕДИТЕ EMAIL" : "ENTER EMAIL ADDRESS"}
                required
              />
              <Mail className="absolute left-4 w-5 h-5 text-white/20 group-focus-within:text-primary transition-colors pointer-events-none" />
              <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-primary/20 animate-pulse" />
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <label className="text-white/30 text-[10px] uppercase tracking-[0.2em] ml-1 font-mono">
              02. {lang === 'UZ' ? "MAXFIY PAROL" : lang === 'RU' ? "СЕКРЕТНЫЙ ПАРОЛЬ" : "AUTH_PASSWORD"}
            </label>
            <div className="relative flex items-center group">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-[60px] pl-12 pr-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-primary/50 focus:ring-0 outline-none transition-all"
                placeholder={lang === 'UZ' ? "PAROLNI KIRITING" : lang === 'RU' ? "ВВЕДИТЕ ПАРОЛЬ" : "ENTER PASSWORD"}
                required
              />
              <Lock className="absolute left-4 w-5 h-5 text-white/20 group-focus-within:text-primary transition-colors pointer-events-none" />
            </div>
            <div className="flex justify-end">
              <button type="button" className="text-primary/60 text-[11px] font-bold uppercase tracking-wider hover:text-primary transition-colors">
                {lang === 'UZ' ? "Parolni untdingizmi?" : lang === 'RU' ? "Забыли пароль?" : "Forgot Password?"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-[60px] bg-primary text-black italic-black text-sm rounded-full shadow-[0_0_20px_rgba(204,255,0,0.2)] active:scale-[0.97] transition-all mt-4 tracking-widest uppercase"
          >
            {lang === 'UZ' ? "TIZIMGA KIRISH" : lang === 'RU' ? "ВОЙТИ В СИСТЕМУ" : "AUTHORIZE ACCESS"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-4">
          <div className="h-[1px] flex-1 bg-white/5" />
          <span className="text-white/20 text-[10px] font-mono tracking-[0.3em]">
            {lang === 'UZ' ? "YOKI" : "OR_CONNECT"}
          </span>
          <div className="h-[1px] flex-1 bg-white/5" />
        </div>

        {/* Social Login */}
        <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-widest active:scale-[0.98]">
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor" opacity="0.6" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="currentColor" opacity="0.6" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="currentColor" opacity="0.6" />
          </svg>
          {lang === 'UZ' ? "Google orqali kirish" : "Sign in with Google"}
        </button>

        {/* Footer */}
        <div className="mt-auto pt-4 pb-2 text-center">
          <p className="text-white/40 text-xs font-medium uppercase tracking-wider">
            {lang === 'UZ' ? "Hisobingiz yo'qmi?" : "No account?"} 
            <Link to="/register" className="text-primary font-bold ml-2 hover:underline transition-all">
              {lang === 'UZ' ? "Ro'yxatdan O'tish" : "Register Now"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
