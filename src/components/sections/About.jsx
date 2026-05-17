import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { label: 'PROJECTS', value: '9+' },
    { label: 'TECHNOLOGIES', value: '10+' },
    { label: 'EXPERIENCE', value: '2YR' },
  ];

  return (
    <section id="about" ref={ref} className="relative min-h-screen flex flex-col items-center justify-center z-10 px-4 py-24">
  <div className="w-full max-w-3xl mx-auto">

        {/* Section label — centered */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
         className="text-purple-400 text-xs tracking-[0.4em] mb-4 text-center w-full"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          ◈ SECTION 02 — DOSSIER
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl font-black mb-12 text-center w-full"
          style={{ fontFamily: 'var(--font-display)', color: '#fff' }}
        >
          THE ORIGIN<br />
          <span style={{ color: '#7C3AED' }}>STORY</span>
        </motion.h2>

        {/* Stacked cards */}
        <div className="flex flex-col gap-6">

          {/* Card 1 — Classified File */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                style={{ background: 'rgba(124,58,237,0.2)', border: '1px solid #7C3AED' }}
              >
                🌌
              </div>
              <span
                className="text-blue-300 text-xs tracking-widest"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                CLASSIFIED FILE
              </span>
            </div>
            <p className="text-white/70 leading-relaxed text-sm mb-4">
              My journey into the digital multiverse began with a single spark — a quest to understand
              the core mechanics of the universe. What started as simple experimentation has evolved
              into an inevitable mission:
            </p>
            <p className="text-base font-semibold mb-4" style={{ color: '#7C3AED' }}>
              "To bring absolute balance to the web through robust and scalable architectures."
            </p>
            <p className="text-white/70 leading-relaxed text-sm">
              I specialize in the art of convergence, seamlessly merging complex backend power
              with the elegance of frontend design. Outside the command center, I fuel my drive
              through competitive sports and the vast narratives of cinematic storytelling.
            </p>
          </motion.div>

          {/* Card 2 — Agent Profile */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="glass rounded-2xl p-8"
          >
            <p
              className="text-xs tracking-[0.3em] text-blue-300 mb-6"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              ◈ AGENT PROFILE ◈
            </p>

            {[
              { label: 'DESIGNATION', value: 'Full Stack Developer' },
              { label: 'ORDER',       value: 'The Black Order' },
              { label: 'BASE',        value: 'Chittagong, Bangladesh' },
              { label: 'MISSION',     value: 'Absolute Balance in Code' },
              { label: 'STATUS',      value: '⬤ ACTIVE' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="flex justify-between items-center py-3 border-b border-white/5"
              >
                <span
                  className="text-xs text-white/40 tracking-widest"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {item.label}
                </span>
                <span
                  className="text-sm font-medium"
                  style={{ color: item.label === 'STATUS' ? '#22C55E' : '#fff' }}
                >
                  {item.value}
                </span>
              </motion.div>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="text-center py-4 rounded-xl"
                  style={{
                    background: 'rgba(124,58,237,0.1)',
                    border: '1px solid rgba(124,58,237,0.3)',
                  }}
                >
                  <p
                    className="text-3xl font-black"
                    style={{ color: '#FBBF24', fontFamily: 'var(--font-display)' }}
                  >
                    {s.value}
                  </p>
                  <p
                    className="text-xs text-white/40 tracking-widest mt-1"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}