import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const showcase = [
  {
    src: '/copertine_projectcard/merinioverline.png',
    alt: 'Progetto Merini Overline',
    position: 'left-[2%] top-[8%] w-[52%] z-20',
    rotate: 'rotate-[-6deg]',
    parallax: 24,
    delay: 0.55,
    float: 6,
  },
  {
    src: '/copertine_projectcard/ledeliziedelsud.png',
    alt: 'Progetto Le Delizie del Sud',
    position: 'right-[0%] top-[0%] w-[44%] z-10',
    rotate: 'rotate-[7deg]',
    parallax: -18,
    delay: 0.7,
    float: 7,
  },
  {
    src: '/copertine_projectcard/madeinrome.png',
    alt: 'Progetto Made In Rome',
    position: 'left-[8%] bottom-[0%] w-[42%] z-30',
    rotate: 'rotate-[5deg]',
    parallax: 16,
    delay: 0.85,
    float: 6,
  },
  {
    src: '/copertine_projectcard/pac.png',
    alt: 'Progetto PAC',
    position: 'right-[4%] bottom-[6%] w-[40%] z-20',
    rotate: 'rotate-[-8deg]',
    parallax: -26,
    delay: 1,
    float: 8,
  },
];

const tickerItems = [
  'Brand Identity',
  'Art Direction',
  'Packaging Design',
  'Digital & Web',
  'Stampa & Cataloghi',
  'Social Media',
];

const stats = [
  { value: '200+', label: 'Progetti' },
  { value: '15+', label: 'Anni di esperienza' },
  { value: '98%', label: 'Clienti soddisfatti' },
];

const HeroSection: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 18, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 18, mass: 0.6 });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const badgeX = useTransform(springX, (v) => v * -12);
  const badgeY = useTransform(springY, (v) => v * -8);

  const line = (delay: number) => ({
    initial: { y: '110%' },
    animate: { y: '0%' },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-dark"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient glows */}
      <motion.div
        className="absolute top-[-25%] left-[-15%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full bg-accent/25 blur-[140px] pointer-events-none"
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute bottom-[-30%] right-[-15%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full bg-accent-dark/20 blur-[130px] pointer-events-none" />

      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at 30% 30%, black 0%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 30% 30%, black 0%, transparent 75%)',
        }}
      />

      {/* Giant background word */}
      <span
        aria-hidden="true"
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-heading font-bold text-[22vw] leading-none tracking-tighter text-white/[0.025] select-none pointer-events-none whitespace-nowrap"
      >
        GRECART
      </span>

      <div className="container relative z-10 pt-28 pb-28 lg:pt-32 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Copy column */}
          <div className="lg:col-span-7 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold mb-7"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
              </span>
              Agenzia Creativa &amp; Design Studio
            </motion.div>

            <h1 className="text-white mb-6 text-[clamp(2.5rem,9vw,4rem)] lg:text-[clamp(3.1rem,5.2vw,5.4rem)] leading-[1.04]">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span className="block" {...line(0.1)}>
                  Diamo forma
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span className="block" {...line(0.22)}>
                  alle tue
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent-light to-accent bg-[length:200%_auto]"
                  initial={{ y: '110%', backgroundPosition: '0% 50%' }}
                  animate={{ y: '0%', backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                  transition={{
                    duration: 0.9,
                    delay: 0.34,
                    ease: [0.16, 1, 0.3, 1],
                    backgroundPosition: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
                  }}
                >
                  visioni più audaci.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
              className="text-base sm:text-lg lg:text-xl text-light/65 font-light max-w-xl mb-9 leading-relaxed"
            >
              Trasformiamo concetti in comunicazione visiva che cattura, coinvolge e converte.
              Rendiamo il tuo brand indimenticabile.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.58, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-5"
            >
              <Link to="/servizi" className="btn btn-primary group px-8 py-4 text-xs sm:text-sm w-full sm:w-auto">
                Scopri cosa facciamo
                <ArrowRight
                  size={17}
                  className="ml-3 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/tutti-i-lavori"
                className="btn btn-outline group px-8 py-4 text-xs sm:text-sm w-full sm:w-auto"
              >
                I nostri lavori
                <ArrowUpRight
                  size={16}
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.72, ease: 'easeOut' }}
              className="mt-10 pt-7 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-4 sm:gap-x-12"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-heading text-2xl sm:text-3xl font-bold text-white leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-light/40">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Visual column */}
          <div className="lg:col-span-5 xl:col-span-6">
            <div className="relative w-full max-w-[330px] sm:max-w-[420px] lg:max-w-[480px] xl:max-w-[520px] mx-auto aspect-[4/5]">
              {/* Soft halo behind the stack */}
              <div className="absolute inset-6 rounded-full bg-accent/20 blur-[80px] pointer-events-none" />

              {showcase.map((item) => {
                const px = useTransform(springX, (v) => v * item.parallax);
                const py = useTransform(springY, (v) => v * (item.parallax * 0.6));
                return (
                  <motion.div
                    key={item.src}
                    className={`absolute ${item.position}`}
                    style={{ x: px, y: py }}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.88 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.9, delay: item.delay, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className={`${item.rotate} transition-transform duration-500 ease-out hover:rotate-0 hover:scale-[1.04]`}>
                        <motion.div
                          animate={{ y: [0, -item.float, 0] }}
                          transition={{ duration: 5 + item.float * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                          className="relative rounded-xl sm:rounded-2xl overflow-hidden ring-1 ring-white/15 shadow-[0_30px_60px_-18px_rgba(0,0,0,0.85)] bg-dark-100"
                        >
                          <img
                            src={item.src}
                            alt={item.alt}
                            loading="eager"
                            className="w-full h-full aspect-[4/5] object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/5 pointer-events-none" />
                        </motion.div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}

              {/* Rotating badge */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-[29%] max-w-[140px] aspect-square"
                style={{ x: badgeX, y: badgeY }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative w-full h-full rounded-full bg-dark/80 backdrop-blur-xl border border-accent/30 shadow-[0_0_40px_rgba(212,175,55,0.25)] flex items-center justify-center">
                  <svg
                    viewBox="0 0 120 120"
                    className="absolute inset-0 w-full h-full animate-[spin_22s_linear_infinite]"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="hero-badge-circle"
                        d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                      />
                    </defs>
                    <text
                      fill="rgba(245,245,245,0.72)"
                      style={{ fontSize: '9px', letterSpacing: '1.9px', fontWeight: 600, textTransform: 'uppercase' }}
                    >
                      <textPath href="#hero-badge-circle" startOffset="0">
                        Grecart Studio • Napoli • Creativo • 
                      </textPath>
                    </text>
                  </svg>
                  <Sparkles className="text-accent w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue (desktop) */}
      <motion.div
        className="hidden lg:flex absolute right-8 bottom-20 flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <span className="text-light/40 text-[10px] uppercase tracking-[0.25em] font-light [writing-mode:vertical-rl]">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-light/15 relative overflow-hidden">
          <motion.div
            className="w-full h-full bg-accent absolute top-0 left-0"
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>

      {/* Services ticker */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/5 bg-dark/50 backdrop-blur-md py-3 sm:py-4 overflow-hidden">
        <div
          className="flex w-max"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
          }}
        >
          {[0, 1].map((copy) => (
            <motion.div
              key={copy}
              className="flex items-center shrink-0"
              animate={{ x: ['0%', '-100%'] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              aria-hidden={copy === 1}
            >
              {tickerItems.map((item) => (
                <React.Fragment key={item}>
                  <span className="px-5 sm:px-7 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-light/45 font-medium whitespace-nowrap">
                    {item}
                  </span>
                  <Sparkles size={10} className="text-accent/70 shrink-0" />
                </React.Fragment>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
