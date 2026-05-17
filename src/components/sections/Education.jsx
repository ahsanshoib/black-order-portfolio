import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';


const TIMELINE = [
  {
    title: 'BSc. IN EEE',
    institution: 'Institution of Engineers, Bangladesh (IEB)',
    detail: 'Specializing in Electrical systems and integrating Software Engineering principles with Advanced Web Protocols.',
    year: '2024 – PRESENT',
    color: '#38BDF8',
    status: 'ACTIVE',
  },
  {
    title: 'DIPLOMA IN ELECTRICAL TECHNOLOGY',
    institution: 'Chittagong Technical College',
    detail: 'Acquired foundational knowledge in Electrical Circuits, Machines, and Basic Telecommunication (RE, IF, AM, FM etc).',
    year: '2024',
    color: '#7C3AED',
    status: 'COMPLETED',
  },
  {
    title: 'SECONDARY SCHOOL CERTIFICATE',
    institution: 'Mirzapur High School | Science',
    detail: 'Completed secondary education with a strong focus on Mathematics and Physics.',
    year: '2019',
    color: '#FBBF24',
    status: 'COMPLETED',
  },
];

function hexRgb(hex) {
  if (!hex || !hex.startsWith('#')) return '124,58,237';
  return [parseInt(hex.slice(1,3),16), parseInt(hex.slice(3,5),16), parseInt(hex.slice(5,7),16)].join(',');
}

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" ref={ref} className="relative min-h-screen flex flex-col items-center justify-center z-10 px-4 py-24">
      <div className="w-full max-w-3xl mx-auto">

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-purple-400 text-xs tracking-[0.4em] mb-4 text-center w-full"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          ◈ SECTION 05 — TIMELINE
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-black text-center w-full"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          EDUCATIONAL{' '}
          <span style={{ color: '#FBBF24' }}>BACKGROUND</span>
        </motion.h2>

        
        <div className="mt-20 relative">

          {/* Vertical line */}
          <motion.div
            className="absolute left-5 top-0 bottom-0 w-px"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.4, delay: 0.2 }}
            style={{
              background: 'linear-gradient(180deg, #38BDF8, #7C3AED, #FBBF24)',
              transformOrigin: 'top',
            }}
          />

          {TIMELINE.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.2 }}
              className="relative pl-16"
              style={{ marginBottom: i < TIMELINE.length - 1 ? '40px' : 0 }}  
            >
              {/* Node */}
              <div className="absolute left-1 top-4">
                <motion.div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  animate={inView ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.5 }}
                  style={{
                    background: `radial-gradient(circle, ${item.color}, ${item.color}44)`,
                    border: `2px solid ${item.color}`,
                    boxShadow: `0 0 14px ${item.color}88`,
                  }}
                >
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                </motion.div>
              </div>

              {/* Card */}
              <div className="glass rounded-2xl p-7" style={{ borderColor: `${item.color}33` }}>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3
                      className="text-lg font-black text-white mb-1.5"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm" style={{ color: item.color, fontFamily: 'var(--font-mono)' }}>
                      {item.institution}
                    </p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2">
                    <span
                      className="text-xs px-3 py-1.5 rounded-full"
                      style={{
                        background: `rgba(${hexRgb(item.color)}, 0.12)`,
                        color: item.color,
                        fontFamily: 'var(--font-mono)',
                        border: `1px solid rgba(${hexRgb(item.color)}, 0.3)`,
                      }}
                    >
                      {item.status}
                    </span>
                    <p className="text-xs text-white/30" style={{ fontFamily: 'var(--font-mono)' }}>
                      {item.year}
                    </p>
                  </div>
                </div>
                <p className="text-white/55 text-sm leading-relaxed">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}