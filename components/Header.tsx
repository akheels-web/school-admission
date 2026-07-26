"use client"
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Header() {
  return (
    <header style={{ 
      padding: '1.5rem 3rem', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      background: 'rgba(255, 255, 255, 0.8)', 
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--surface-border)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <h1 style={{ margin: 0, color: 'var(--primary-violet)', fontSize: '1.8rem', fontWeight: 800 }}>EduPremium</h1>
      <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link href="/" style={{ textDecoration: 'none', color: 'var(--foreground)', fontWeight: 500 }}>Home</Link>
        <Link href="/admissions" style={{ textDecoration: 'none', color: 'var(--foreground)', fontWeight: 500 }}>Admissions</Link>
        <Link href="/sports" style={{ textDecoration: 'none', color: 'var(--foreground)', fontWeight: 500 }}>Sports</Link>
        <Link href="/admin" style={{ 
          background: 'transparent',
          color: 'var(--primary-violet)',
          border: '2px solid var(--primary-violet)',
          padding: '0.5rem 1.5rem',
          borderRadius: '2rem',
          fontWeight: 'bold',
          textDecoration: 'none',
          transition: 'all 0.2s ease'
        }}>Login Portal</Link>
      </nav>
    </header>
  )
}
