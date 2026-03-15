import { motion } from 'framer-motion'

export default function StepFlow({ steps }) {
  return (
    <div>
      {/* Desktop */}
      <div className="hidden md:grid" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)`, gap: 0 }}>
        {steps.map((step, i) => (
          <motion.div key={step.title}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="relative px-6 py-8"
            style={{ borderRight: i < steps.length - 1 ? '1px solid var(--border)' : 'none' }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--gold)', letterSpacing: '0.12em', marginBottom: '12px' }}>
              {String(i + 1).padStart(2, '0')}
            </div>
            <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '8px', lineHeight: 1.3 }}>
              {step.title}
            </h4>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--slate)', lineHeight: 1.65 }}>
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        {steps.map((step, i) => (
          <motion.div key={step.title}
            initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex gap-5 py-6"
            style={{ borderBottom: i < steps.length - 1 ? '1px solid var(--border)' : 'none' }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--gold)', flexShrink: 0, paddingTop: '2px', minWidth: '28px' }}>
              {String(i + 1).padStart(2, '0')}
            </div>
            <div>
              <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--navy)', marginBottom: '6px' }}>
                {step.title}
              </h4>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--slate)', lineHeight: 1.65 }}>
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
