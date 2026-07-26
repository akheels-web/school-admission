"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import styles from '../admissions/page.module.css'

export default function SportsPage() {
  return (
    <main className={styles.container} style={{ maxWidth: '1200px' }}>
      <motion.div 
        className={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link href="/" style={{ color: 'var(--primary-violet)', textDecoration: 'none', fontWeight: 'bold', marginBottom: '2rem', display: 'inline-block' }}>
          &larr; Back to Home
        </Link>
        <h1 className={styles.title}>Premium Sports Facilities</h1>
        <p className={styles.subtitle}>Nurturing physical health, teamwork, and discipline through world-class athletics.</p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}>
        {[1, 2, 3].map((item) => (
          <motion.div 
            key={item}
            className="glass-panel"
            style={{ padding: '1rem', borderRadius: '1.5rem', overflow: 'hidden' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ background: 'var(--surface-border)', height: '250px', borderRadius: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'var(--foreground)', opacity: 0.5 }}>Real Photo Placeholder {item}</span>
            </div>
            <h3 style={{ padding: '0 1rem', color: 'var(--primary-violet)', margin: '0.5rem 0' }}>Championship {item}</h3>
            <p style={{ padding: '0 1rem', marginBottom: '1rem' }}>Our state of the art facilities provide the perfect environment.</p>
          </motion.div>
        ))}
      </div>
    </main>
  )
}
