import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/ahsanshoib',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    color: '#ffffff',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/ahsan-shoib-ratul',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: '#0A66C2',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/8801642871497',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
      </svg>
    ),
    color: '#25D366',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [focused, setFocused] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const formData = new FormData(e.target);
    try {
      const res = await fetch('https://formspree.io/f/xgodvrpg', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        e.target.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputStyle = (name) => ({
    background: 'rgba(11,15,26,0.8)',
    border: `1px solid ${focused === name ? '#7C3AED' : 'rgba(255,255,255,0.08)'}`,
    boxShadow: focused === name ? '0 0 15px rgba(124,58,237,0.35)' : 'none',
    color: '#fff',
    fontFamily: 'var(--font-body)',
    transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
    outline: 'none',
    width: '100%',
    borderRadius: '12px',
    padding: '14px 16px',
    fontSize: '14px',
  });

  return (
    <section
      id="contact"
      ref={ref}
      className="relative flex flex-col items-center justify-center z-10 px-4 py-24"
    >
      <div className="w-full max-w-3xl mx-auto">

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-purple-400 text-xs tracking-[0.4em] mb-4 text-center w-full"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          ◈ SECTION 06 — SIGNAL
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-black mb-6 text-center w-full"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          INITIATE <span style={{ color: '#38BDF8' }}>SIGNAL</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-white/50 mb-20 text-sm leading-relaxed text-center w-full max-w-lg mx-auto"
        >
          Initiating a new cosmic shift? Let us converge our power and discuss how
          we can engineer your vision into an inevitable reality.
        </motion.p>

        {/* GET IN TOUCH */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="mb-10"
        >
          <p
            className="text-xs tracking-widest text-blue-300 mb-8 text-center w-full"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            ◈ GET IN TOUCH TODAY
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: '📡', label: 'EMAIL',    value: 'ahsanshoib60@gmail.com' },
              { icon: '📞', label: 'PHONE',    value: '+880 1642871497' },
              { icon: '🌍', label: 'LOCATION', value: 'Chittagong, Bangladesh' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="glass rounded-xl p-5 flex flex-col items-center text-center gap-3"
              >
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p
                    className="text-xs text-white/30 tracking-widest mb-1"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {item.label}
                  </p>
                  <p className="text-sm text-white break-all">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Transmission Console */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="glass rounded-2xl p-8"
        >
          <p
            className="text-xs tracking-widest text-purple-400 mb-6 text-center"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            ◈ TRANSMISSION CONSOLE
          </p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input
                type="text"
                name="name"
                placeholder="Dione Thanos"
                required
                onFocus={() => setFocused('Name')}
                onBlur={() => setFocused(null)}
                style={inputStyle('Name')}
              />
              <input
                type="email"
                name="email"
                placeholder="thanostitan@gmail.com"
                required
                onFocus={() => setFocused('Email')}
                onBlur={() => setFocused(null)}
                style={inputStyle('Email')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input
                type="text"
                name="phone"
                placeholder="(123) 456-789"
                onFocus={() => setFocused('Phone')}
                onBlur={() => setFocused(null)}
                style={inputStyle('Phone')}
              />
              <input
                type="text"
                name="company"
                placeholder="Facebook"
                onFocus={() => setFocused('Company')}
                onBlur={() => setFocused(null)}
                style={inputStyle('Company')}
              />
            </div>

            <textarea
              name="message"
              rows={5}
              placeholder="Please type your message here..."
              required
              onFocus={() => setFocused('Message')}
              onBlur={() => setFocused(null)}
              style={{ ...inputStyle('Message'), resize: 'none', marginBottom: '20px' }}
            />

            {/* Status messages */}
            {status === 'success' && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-green-400 text-xs text-center mb-4 tracking-widest"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                ✓ TRANSMISSION SENT SUCCESSFULLY
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-xs text-center mb-4 tracking-widest"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                ✗ TRANSMISSION FAILED — TRY AGAIN
              </motion.p>
            )}

            {/* Submit button */}
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={{
                scale: status === 'sending' ? 1 : 1.02,
                boxShadow: '0 0 25px rgba(124,58,237,0.6), 0 0 50px rgba(56,189,248,0.2)',
              }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-4 rounded-xl font-bold tracking-widest text-sm text-white"
              style={{
                fontFamily: 'var(--font-mono)',
                background:
                  status === 'sending'
                    ? 'rgba(124,58,237,0.4)'
                    : 'linear-gradient(135deg, #7C3AED 0%, #38BDF8 100%)',
                boxShadow: '0 0 15px rgba(124,58,237,0.4)',
                cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
              }}
            >
              {status === 'sending' ? '⟳ TRANSMITTING...' : '⚡ SEND TRANSMISSION'}
            </motion.button>
          </form>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-32 pt-12 flex flex-col items-center gap-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {/* Social icons */}
          <div className="flex items-center gap-8">
            {SOCIALS.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.label}
                whileHover={{ scale: 1.3, color: s.color }}
                className="transition-colors duration-300"
                style={{ color: 'rgba(255,255,255,0.35)' }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p
            className="text-white/20 text-xs tracking-[0.3em] pb-6"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            © 2026 THE BLACK ORDER | COSMIC EQUILIBRIUM
          </p>
        </motion.footer>

      </div>
    </section>
  );
}