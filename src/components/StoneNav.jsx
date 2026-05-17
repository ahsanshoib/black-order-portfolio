import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const STONES = [
  { id: 'hero',      label: 'SPACE : HOME',   img: '/bluestone.png' },
  { id: 'about',     label: 'MIND : ABOUT',  img: '/yellowstone.png' },
  { id: 'skills',    label: 'POWERS : SKILLS',   img: '/purplestone.png' },
  { id: 'projects',  label: 'REALITY : PROJECTS', img: '/redstone.png' },
  { id: 'education', label: 'TIME : TIMELINE', img: '/greenstone.png' },
  { id: 'contact',   label: 'SOUL : CONTACT',   img: '/orangestone.png' },
];

export default function StoneNav() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const observers = STONES.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {STONES.map((stone) => {
        const isActive = active === stone.id;
        return (
          <motion.button
            key={stone.id}
            onClick={() => scrollTo(stone.id)}
            title={stone.label}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            animate={{
              opacity: isActive ? 1 : 0.35,
              scale: isActive ? 1.25 : 1,
              filter: isActive
                ? 'drop-shadow(0 0 8px rgba(255,255,255,0.8)) drop-shadow(0 0 16px rgba(255,255,255,0.4))'
                : 'grayscale(60%) blur(0.5px)',
            }}
            transition={{ duration: 0.35 }}
            className="relative w-9 h-9 rounded-full"
          >
            {isActive && (
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{ scale: [1, 2.2], opacity: [0.4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ background: 'rgba(255,255,255,0.3)' }}
              />
            )}
            <img
              src={stone.img}
              alt={stone.label}
              className="w-full h-full object-contain rounded-full"
              style={{
                backdropFilter: isActive ? 'none' : 'blur(4px)',
              }}
            />
          </motion.button>
        );
      })}
    </div>
  );
}