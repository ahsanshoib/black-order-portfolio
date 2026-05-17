import { motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'HOME',     href: '#hero' },
  { label: 'DOSSIER',  href: '#about' },
  { label: 'POWERS',   href: '#skills' },
  { label: 'MISSIONS', href: '#projects' },
  { label: 'SIGNAL',   href: '#contact' },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4 px-6"
    >
      <div className="glass rounded-full px-8 py-3 flex gap-8">
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-xs tracking-widest text-white/70 hover:text-purple-400 transition-colors duration-300"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {label}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}