import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';

const PROJECTS = [
  {
    id: 1,
    title: 'DIGITOOLS WEAPON',
    desc: 'A premium e-commerce platform offering essential digital tools and software to empower creators, developers, and businesses globally.',
    color: '#7C3AED',
    tag: 'E-COMMERCE',
  },
  {
    id: 2,
    title: 'FAAAAH ANYTIME',
    desc: 'A fun, interactive soundboard project designed to trigger the iconic "Fah" sound effect for instant humor and creative entertainment.',
    color: '#38BDF8',
    tag: 'INTERACTIVE',
  },
  {
    id: 3,
    title: 'AVENGERS! ASSEMBLE',
    desc: 'A personal relationship management tool to track connections with family and kin, ensuring your inner circle stays stronger than ever.',
    color: '#FBBF24',
    tag: 'CRM',
  },
  ...Array.from({ length: 6 }, (_, i) => ({
    id: i + 4,
    title: `PROJECT ${i + 4}`,
    desc: 'Mission details classified. Authorization required to access this dossier.',
    color: '#444466',
    tag: 'CLASSIFIED',
  })),
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [center, setCenter] = useState(4); // 0-indexed, center is index 4 (5th card)

  const getVisibleIndices = () => {
    const total = PROJECTS.length;
    return [
      (center - 1 + total) % total,
      center,
      (center + 1) % total,
    ];
  };

  const [left, mid, right] = getVisibleIndices();

  return (
<section id="projects" ref={ref} className="relative min-h-screen flex flex-col items-center justify-center z-10 px-4 py-24">
  <div className="w-full max-w-6xl mx-auto">

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-purple-400 text-xs tracking-[0.4em] mb-4 text-center w-full"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
 
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-black mb-4 text-center w-full" 
          style={{ fontFamily: 'var(--font-display)' }}
        >

          CLASSIFIED <span style={{ color: '#7C3AED' }}>PROJECTS</span>
        </motion.h2>
       <p className="text-white/40 text-sm mb-12 text-center w-full" items-center justify-center w-full style={{ fontFamily: 'var(--font-mono)' }}>
       
          {PROJECTS.length} TOTAL MISSIONS • 3 DECLASSIFIED
        </p>

        {/* Carousel */}
        <div className="relative flex items-center justify-center gap-4 h-80">
          {[left, mid, right].map((idx, pos) => {
            const project = PROJECTS[idx];
            const isCenter = pos === 1;
            return (
              <motion.div
                key={project.id}
                onClick={() => !isCenter && setCenter(idx)}
                animate={{
                  scale: isCenter ? 1 : 0.82,
                  opacity: isCenter ? 1 : 0.5,
                  zIndex: isCenter ? 10 : 1,
                }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className="relative rounded-2xl p-6 cursor-pointer select-none"
                style={{
                  width: isCenter ? 320 : 260,
                  minHeight: 260,
                  background: isCenter
                    ? `linear-gradient(135deg, rgba(11,15,26,0.95), rgba(${hexToRgb2(project.color)},0.12))`
                    : 'rgba(11,15,26,0.6)',
                  border: `1px solid ${isCenter ? project.color : 'rgba(255,255,255,0.06)'}`,
                  boxShadow: isCenter ? `0 0 30px rgba(${hexToRgb2(project.color)},0.25)` : 'none',
                  backdropFilter: 'blur(20px)',
                  flexShrink: 0,
                }}
              >
                {/* Card number */}
                <div
                  className="text-5xl font-black mb-3 opacity-20"
                  style={{ fontFamily: 'var(--font-display)', color: project.color }}
                >
                  {String(project.id).padStart(2, '0')}
                </div>
                {/* Tag */}
                <span
                  className="text-xs tracking-widest px-2 py-1 rounded-full mb-3 inline-block"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    background: `rgba(${hexToRgb2(project.color)}, 0.15)`,
                    color: project.color,
                    border: `1px solid rgba(${hexToRgb2(project.color)}, 0.3)`,
                  }}
                >
                  {project.tag}
                </span>
                <h3
                  className="text-lg font-black mb-2 text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {project.title}
                </h3>
                <p className="text-white/50 text-xs leading-relaxed">
                  {project.desc}
                </p>
                {isCenter && (
                  <motion.div
                    className="mt-4 flex gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <button
                      className="text-xs px-4 py-2 rounded-full font-semibold"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        background: project.color,
                        color: '#fff',
                      }}
                    >
                      VIEW MISSION
                    </button>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {PROJECTS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCenter(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: center === i ? 24 : 8,
                height: 8,
                background: center === i ? '#7C3AED' : 'rgba(255,255,255,0.15)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function hexToRgb2(hex) {
  if (!hex.startsWith('#')) return '124,58,237';
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  `return ${r},${g},${b}`;
}