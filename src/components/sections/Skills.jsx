import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TECH_LOGOS = [
  { name: 'JavaScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'HTML5',      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3',       url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Firebase',   url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
  { name: 'Tailwind',   url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Next.js',    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'React',      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Express',    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
  { name: 'MongoDB',    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'GitHub',     url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
];

const EXPERTISE = [
  {
    category: 'Frontend Development',
    skills: [
      { name: 'HTML5',      level: 95, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'JavaScript', level: 92, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'React.JS',   level: 90, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Tailwind',   level: 93, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    ],
  },
  {
    category: 'Backend Development',
    skills: [
      { name: 'Node.JS',    level: 88, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'MongoDB',    level: 87, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'Express.JS', level: 86, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { name: 'Firebase',   level: 72, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" ref={ref} className="relative min-h-screen flex flex-col items-center justify-center z-10 px-4 py-24">
      <div className="w-full max-w-4xl mx-auto">

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-purple-400 text-xs tracking-[0.4em] mb-4 text-center w-full"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          ◈ SECTION 03 — POWERS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-black mb-3 text-center w-full"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          MY TECH <span style={{ color: '#7C3AED' }}>STACK</span>
        </motion.h2>

        <p
          className="text-white/40 text-xs mb-16 text-center w-full" 
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          PART A — LOGO CLUSTER
        </p>

        {/* Logo grid */}
        <div className="grid grid-cols-5 md:grid-cols-10 gap-4 mb-24 justify-items-center">  {/* ← mb-24 বাড়ানো */}
          {TECH_LOGOS.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.06, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.25, rotate: 6 }}
              className="w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer p-2"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              title={tech.name}
            >
              <img
                src={tech.url}
                alt={tech.name}
                className="w-full h-full object-contain"
                style={{
                  filter: ['Express', 'Next.js', 'GitHub'].includes(tech.name) ? 'invert(1)' : 'none',
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Combat Skills heading */}
        <motion.h3
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-2xl md:text-3xl font-black mb-3 text-center w-full"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          COMBAT SKILLS :{' '}
          <span style={{ color: '#FBBF24' }}>MY TECH LEVEL</span>
        </motion.h3>

        <p
          className="text-white/40 text-xs mb-14 text-center w-full"  
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          PART B — DETAILED BREAKDOWN
        </p>

        {/* Expertise cards */}
        <div className="flex flex-col gap-6">
          {EXPERTISE.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + ci * 0.15 }}
              className="glass rounded-2xl p-8"
            >
              <p
                className="text-xs tracking-widest text-blue-300 mb-8"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                ◈ {cat.category.toUpperCase()}
              </p>
              {cat.skills.map((skill, si) => (
                <div key={skill.name} className="mb-7">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-5 h-5 object-contain"
                        style={{ filter: skill.name === 'Express.JS' ? 'invert(1)' : 'none' }}
                      />
                      <span className="text-sm font-medium text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-xs" style={{ color: '#FBBF24', fontFamily: 'var(--font-mono)' }}>
                      {skill.level >= 90 ? 'EXPERT' : 'INTERMEDIATE'} — {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}% `} : {}}
                      transition={{ duration: 1.2, delay: 0.7 + ci * 0.1 + si * 0.1, ease: 'easeOut' }}
                      style={{
                        background: 'linear-gradient(90deg, #7C3AED, #38BDF8)',
                        boxShadow: '0 0 8px rgba(124,58,237,0.7)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}