import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 z-10 pt-32 pb-16"
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mb-16 px-5 py-2 rounded-full border border-purple-500/40 text-purple-300 text-xs tracking-[0.3em]"
        style={{
          fontFamily: 'var(--font-mono)',
          background: 'rgba(124,58,237,0.1)',
          boxShadow: '0 0 20px rgba(124,58,237,0.25)',
        }}
      >
        ⬡ THE BLACK ORDER ⬡
      </motion.div>

      {/* Photo Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.5 }}
        className="relative flex items-center justify-center"
        style={{ marginBottom: '56px' }} 
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute"
          style={{
            width: 280, height: 280, borderRadius: '50%',
            border: '2px solid transparent',
            borderTopColor: '#7C3AED', borderRightColor: '#38BDF8',
            borderBottomColor: 'transparent', borderLeftColor: '#FBBF24',
            filter: 'drop-shadow(0 0 8px #7C3AED)',
          }}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute"
          style={{ width: 248, height: 248, borderRadius: '50%', border: '1px dashed rgba(56,189,248,0.4)' }}
        />
        {[0, 90, 180, 270].map((deg) => (
          <motion.div
            key={deg}
            className="absolute"
            style={{
              width: 300, height: 300, borderRadius: '50%',
              border: '1px solid transparent',
              borderTopColor: 'rgba(251,191,36,0.3)',
              transform: `rotate(${deg}deg)`,
            }}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: deg / 360 }}
          />
        ))}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute"
          style={{
            width: 230, height: 230, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124,58,237,0.4), transparent)',
          }}
        />
        <div
          style={{
            width: 220, height: 220, borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid rgba(124,58,237,0.6)',
            boxShadow: '0 0 25px rgba(124,58,237,0.5), 0 0 50px rgba(56,189,248,0.2), inset 0 0 20px rgba(0,0,0,0.5)',
            position: 'relative', zIndex: 2,
          }}
        >
          <img
            src="/photo-of-portfolio.png"
            alt="Ahsan Shoib Ratul"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <motion.div
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute', left: '50%', transform: 'translateX(-50%)',
            width: 220, height: 2,
            background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.6), transparent)',
            borderRadius: 1, zIndex: 3, pointerEvents: 'none',
          }}
        />
      </motion.div>

      {/* Name */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="mb-5"
      >
        <h1
          className="text-4xl md:text-6xl lg:text-6xl font-black leading-none tracking-[-0.02em]"
          style={{
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #ffffff 0%, #38BDF8 60%, #7C3AED 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          AHSAN SHOIB RATUL
        </h1>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.95 }}
        className="mb-10"   
      >
        <p
          className="text-base md:text-lg font-semibold tracking-[0.25em] text-blue-300/80"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          FULL STACK DEVELOPER
        </p>
        <div
          className="h-px mt-3 mx-auto w-40"
          style={{ background: 'linear-gradient(90deg, transparent, #7C3AED, #38BDF8, transparent)' }}
        />
      </motion.div>

      {/* Bio */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="max-w-lg text-white/55 text-sm md:text-base leading-relaxed mb-16"  
        style={{ fontFamily: 'var(--font-body)' }}
      >
        A Full-Stack Developer of the Black Order, engineering digital interfaces
        with cosmic precision. Driven by the quest for absolute balance in code and
        fueled by the power of{' '}
        <span className="text-purple-400">'How things work.'</span>
        {' '}Building an inevitable future, one line at a time.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.25 }}
        className="flex flex-col sm:flex-row gap-5"
      >
        <motion.a
          href="./updated_portfolio.pdf"
          download="./updated_portfolio.pdf"
          whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(124,58,237,0.8), 0 0 50px rgba(124,58,237,0.3)' }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-full font-semibold text-white text-sm tracking-widest inline-flex items-center gap-2 justify-center"
          style={{
            fontFamily: 'var(--font-mono)',
            background: 'linear-gradient(135deg, #7C3AED, #6D28D9)',
            boxShadow: '0 0 15px rgba(124,58,237,0.6), 0 0 40px rgba(124,58,237,0.2)',
          }}
        >
          ⬇️ DOWNLOAD DATA-FILE
        </motion.a>
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(56,189,248,0.4)' }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-full font-semibold text-blue-300 text-sm tracking-widest inline-flex items-center gap-2 justify-center"
          style={{ fontFamily: 'var(--font-mono)', border: '2px solid #38BDF8', background: 'transparent' }}
        >
          ⚡ INITIATE CONTACT
        </motion.a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-px h-12" style={{ background: 'linear-gradient(180deg, #7C3AED, transparent)' }} />
        <p className="text-xs text-white/30 tracking-widest mt-2" style={{ fontFamily: 'var(--font-mono)' }}>
          SCROLL
        </p>
      </motion.div>
    </section>
  );
}