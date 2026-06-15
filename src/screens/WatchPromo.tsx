import React from 'react';
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Compass,
  Cpu,
  Gauge,
  Map,
  Menu,
  Mountain,
  Radio,
  Satellite,
  Shield,
  ShoppingBag,
  Sparkles,
  Waves,
  Zap
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const specs = [
  { value: "31", label: "kun batareya", icon: BatteryCharging },
  { value: "10 ATM", label: "suvga chidamli", icon: Waves },
  { value: "GPS+", label: "multi-band aniqlik", icon: Satellite },
  { value: "AMOLED", label: "safir yorqinlik", icon: Sparkles }
];

const adventures = [
  {
    title: "Trail running",
    text: "ClimbPro, PacePro va live stamina bilan tog' yo'laklarida ritmni yo'qotmang.",
    icon: Mountain
  },
  {
    title: "Diving & swim",
    text: "10 ATM korpus, yurak urishi monitoringi va suv osti rejimlari bilan ishonchli.",
    icon: Waves
  },
  {
    title: "Navigation",
    text: "Dual-frequency GPS va offline xaritalar manzilgacha eng ravon yo'lni ko'rsatadi.",
    icon: Compass
  }
];

const watchFaces = [
  { name: "Fenix Carbon", price: "7,490,000 UZS", accent: "from-lime-300 to-emerald-400" },
  { name: "Epix Sapphire", price: "8,900,000 UZS", accent: "from-cyan-300 to-blue-500" },
  { name: "Tactix Solar", price: "10,250,000 UZS", accent: "from-orange-300 to-red-500" }
];

export default function WatchPromo() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-y-auto bg-[#020402] text-white selection:bg-lime-300/30">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-[-12%] top-[-20%] h-[520px] w-[520px] rounded-full bg-lime-400/20 blur-[130px]" />
        <div className="absolute right-[-16%] top-[18%] h-[620px] w-[620px] rounded-full bg-cyan-400/10 blur-[150px]" />
        <div className="absolute bottom-[-22%] left-[20%] h-[520px] w-[520px] rounded-full bg-emerald-500/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.045)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="absolute inset-0 watch-noise opacity-[0.08]" />
      </div>

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#020402]/70 px-4 backdrop-blur-2xl md:px-10">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-white/80 transition hover:border-lime-300/50 hover:text-lime-200"
          >
            <Menu className="h-5 w-5 transition group-hover:rotate-90" />
            <span className="hidden text-xs font-bold uppercase tracking-[0.3em] sm:block">Menu</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full border border-lime-300/60 bg-lime-300/10 shadow-[0_0_28px_rgba(204,255,0,0.28)]">
              <div className="m-2 h-5 w-5 rounded-full bg-lime-300" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.5em] text-lime-200">Garmin</p>
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/45">Adventure watch</p>
            </div>
          </div>

          <button className="group flex items-center gap-3 rounded-full bg-lime-300 px-4 py-2 font-bold text-black shadow-[0_0_35px_rgba(204,255,0,0.24)] transition hover:scale-105">
            <ShoppingBag className="h-5 w-5" />
            <span className="hidden text-xs uppercase tracking-[0.2em] sm:block">Buyurtma</span>
          </button>
        </div>
      </nav>

      <main className="relative z-10">
        <section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-8">
          <div className="relative">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-lime-200">
              <Radio className="h-4 w-4 animate-pulse" />
              Fenix 3D showcase
            </div>
            <h1 className="max-w-4xl text-6xl font-black uppercase leading-[0.86] tracking-[-0.08em] text-white md:text-8xl xl:text-[118px]">
              Chegara <span className="block text-transparent bg-clip-text bg-gradient-to-r from-lime-200 via-emerald-300 to-cyan-200">ortidagi</span> kuch
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/68 md:text-xl">
              Garmin ruhidagi premium sport soati: safir oynali korpus, multi-band GPS,
              AI mashg'ulot tahlili va tungi AMOLED xarita. Har bir piksel sarguzashtga tayyor.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button className="group rounded-full bg-lime-300 px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-black shadow-[0_0_42px_rgba(204,255,0,0.28)] transition hover:-translate-y-1 hover:shadow-[0_0_70px_rgba(204,255,0,0.42)]">
                3D ko'rinishni boshlash
                <ArrowRight className="ml-3 inline h-5 w-5 transition group-hover:translate-x-1" />
              </button>
              <button className="rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white/85 backdrop-blur transition hover:border-cyan-300/50 hover:text-cyan-100">
                Texnik imkoniyatlar
              </button>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
              {specs.map(({ value, label, icon: Icon }) => (
                <div key={label} className="group rounded-3xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl transition hover:-translate-y-1 hover:border-lime-300/40 hover:bg-lime-300/[0.07]">
                  <Icon className="mb-5 h-6 w-6 text-lime-200" />
                  <p className="text-2xl font-black tracking-[-0.06em]">{value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/45">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[620px] perspective-3d">
            <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime-300/15 watch-orbit" />
            <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/10 watch-orbit-reverse" />
            <div className="absolute left-[8%] top-[13%] rounded-3xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl watch-float">
              <p className="text-xs uppercase tracking-[0.28em] text-white/45">Altitude</p>
              <p className="mt-1 text-3xl font-black text-lime-200">3,842m</p>
            </div>
            <div className="absolute bottom-[14%] right-[2%] rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.07] p-4 backdrop-blur-xl watch-float-delayed">
              <p className="text-xs uppercase tracking-[0.28em] text-white/45">VO2 Max</p>
              <p className="mt-1 text-3xl font-black text-cyan-100">61</p>
            </div>

            <div className="watch-stage absolute left-1/2 top-1/2 h-[520px] w-[360px] -translate-x-1/2 -translate-y-1/2">
              <div className="watch-strap watch-strap-top" />
              <div className="watch-strap watch-strap-bottom" />
              <div className="watch-body">
                <div className="watch-bezel">
                  <span className="bezel-mark left-1/2 top-3 -translate-x-1/2">N</span>
                  <span className="bezel-mark right-5 top-1/2 -translate-y-1/2">E</span>
                  <span className="bezel-mark bottom-3 left-1/2 -translate-x-1/2">S</span>
                  <span className="bezel-mark left-5 top-1/2 -translate-y-1/2">W</span>
                </div>
                <div className="watch-screen">
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(204,255,0,0.26),transparent_28%),linear-gradient(145deg,#05110a,#010301_60%,#10231a)]" />
                  <div className="absolute inset-6 rounded-full border border-lime-300/20" />
                  <div className="absolute left-1/2 top-[18%] -translate-x-1/2 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-lime-200">GARMIN</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.28em] text-white/45">Expedition mode</p>
                  </div>
                  <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime-300/30">
                    <div className="absolute inset-4 rounded-full border border-white/10" />
                    <div className="watch-compass-hand" />
                    <div className="absolute inset-0 animate-pulse rounded-full bg-lime-300/[0.03]" />
                  </div>
                  <div className="absolute bottom-[22%] left-1/2 w-52 -translate-x-1/2">
                    <div className="flex items-end justify-between gap-1">
                      {[34, 52, 38, 72, 56, 88, 66, 92, 74].map((height, index) => (
                        <span
                          key={height + index}
                          className="w-3 rounded-full bg-gradient-to-t from-lime-400 to-cyan-200"
                          style={{ height: `${height}px`, opacity: 0.38 + index * 0.05 }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="absolute bottom-[13%] left-1/2 flex -translate-x-1/2 gap-4 text-center">
                    <div>
                      <p className="text-xl font-black text-white">142</p>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-white/40">bpm</p>
                    </div>
                    <div>
                      <p className="text-xl font-black text-lime-200">8.6</p>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-white/40">km</p>
                    </div>
                    <div>
                      <p className="text-xl font-black text-cyan-100">91%</p>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-white/40">body</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 md:px-10">
          <div className="grid gap-5 lg:grid-cols-3">
            {adventures.map(({ title, text, icon: Icon }) => (
              <article key={title} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-8 backdrop-blur-xl transition hover:-translate-y-2 hover:border-lime-300/35">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-lime-300/10 blur-3xl transition group-hover:bg-cyan-300/15" />
                <Icon className="h-10 w-10 text-lime-200" />
                <h2 className="mt-8 text-3xl font-black uppercase tracking-[-0.06em]">{title}</h2>
                <p className="mt-4 leading-7 text-white/62">{text}</p>
                <div className="mt-8 h-1 rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-lime-300 to-cyan-300" />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden py-24">
          <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-lime-300/30 to-transparent" />
          <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[2.5rem] border border-white/10 bg-[#07100a]/80 p-8 backdrop-blur-2xl">
              <p className="text-sm font-black uppercase tracking-[0.35em] text-lime-200">Performance lab</p>
              <h2 className="mt-5 text-5xl font-black uppercase leading-none tracking-[-0.07em] md:text-6xl">
                Har soniya aniq o'lchanadi
              </h2>
              <p className="mt-6 text-lg leading-8 text-white/65">
                Sensorlar paneli yurak urishi, stress, uyqu, altitude va marshrutni real-time tahlil qiladi.
                Premium 3D interfeys mahsulotni ko'rgazmadagidek his qildiradi.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { title: "AI Coach", value: "Adaptiv mashg'ulot", icon: Cpu },
                { title: "Topo Map", value: "Offline navigatsiya", icon: Map },
                { title: "Pulse Ox", value: "24/7 biometrika", icon: Activity },
                { title: "Titanium", value: "Harbiy chidamlilik", icon: Shield }
              ].map(({ title, value, icon: Icon }) => (
                <div key={title} className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent opacity-0 transition hover:opacity-100" />
                  <Icon className="h-8 w-8 text-cyan-100" />
                  <p className="mt-8 text-xs font-black uppercase tracking-[0.3em] text-white/40">{title}</p>
                  <p className="mt-2 text-2xl font-black tracking-[-0.05em]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 md:px-10">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.35em] text-lime-200">Collection</p>
              <h2 className="mt-3 text-5xl font-black uppercase tracking-[-0.07em]">Garmin premium line</h2>
            </div>
            <button className="group flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white/75 transition hover:border-lime-300/50 hover:text-lime-100">
              Hammasini ko'rish <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {watchFaces.map(({ name, price, accent }) => (
              <article key={name} className="group overflow-hidden rounded-[2.2rem] border border-white/10 bg-[#080d09] p-5 transition hover:-translate-y-2 hover:border-lime-300/35">
                <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[1.8rem] bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.14),transparent_30%),#020402]">
                  <div className={`absolute inset-x-10 top-12 h-40 rounded-full bg-gradient-to-r ${accent} opacity-25 blur-3xl transition group-hover:opacity-40`} />
                  <MiniWatch />
                  <div className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-white/70 backdrop-blur">3D</div>
                </div>
                <div className="flex items-end justify-between px-2 py-5">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.25em] text-white/35">Smartwatch</p>
                    <h3 className="mt-2 text-2xl font-black tracking-[-0.06em]">{name}</h3>
                  </div>
                  <p className="text-right text-sm font-bold text-lime-200">{price}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-24 pt-8 md:px-10">
          <div className="relative overflow-hidden rounded-[2.8rem] border border-lime-300/20 bg-lime-300 p-8 text-black md:p-12">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/50 blur-3xl" />
            <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.3em] opacity-60">Ready for launch</p>
                <h2 className="mt-3 max-w-3xl text-4xl font-black uppercase leading-none tracking-[-0.07em] md:text-6xl">
                  Sarguzashtingiz uchun flagman landing tayyor.
                </h2>
              </div>
              <button className="group rounded-full bg-black px-7 py-4 text-sm font-black uppercase tracking-[0.2em] text-lime-200 transition hover:scale-105">
                Xarid qilish <Zap className="ml-2 inline h-5 w-5" />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function MiniWatch() {
  return (
    <div className="relative h-64 w-44 rotate-[-8deg] transition duration-700 group-hover:rotate-0">
      <div className="absolute left-1/2 top-0 h-24 w-20 -translate-x-1/2 rounded-t-[2rem] bg-gradient-to-b from-zinc-700 to-zinc-950" />
      <div className="absolute bottom-0 left-1/2 h-24 w-20 -translate-x-1/2 rounded-b-[2rem] bg-gradient-to-t from-zinc-700 to-zinc-950" />
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-zinc-500 via-zinc-950 to-black p-3 shadow-2xl">
        <div className="flex h-full w-full items-center justify-center rounded-full border border-lime-300/25 bg-[#031006]">
          <Gauge className="h-16 w-16 text-lime-200" />
        </div>
      </div>
    </div>
  );
}
