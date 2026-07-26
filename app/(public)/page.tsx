"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import styles from './page.module.css'
import ImageCarousel from '../../components/ImageCarousel'

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <motion.h2 
          className={styles.title}
          initial="hidden" animate="visible" variants={fadeInUp}
        >
          Empowering the Next Generation
        </motion.h2>
        
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A premium educational experience designed to foster creativity, intellect, and character in a vibrant community. Join us to shape the future.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Link href="/admissions">
            <button className={styles.ctaBtn}>
              Begin Admission Journey
            </button>
          </Link>
        </motion.div>
      </section>

      <ImageCarousel />

      {/* Welcome Section */}
      <motion.section 
        style={{ marginTop: '5rem', textAlign: 'center' }}
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
      >
        <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-violet)', marginBottom: '1.5rem' }}>Welcome to EduPremium</h3>
        <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.8', opacity: 0.9 }}>
          At EduPremium, we believe in a holistic approach to education. Our state-of-the-art campus offers a nurturing environment where children thrive academically, socially, and physically. From interactive smart classrooms to vast playgrounds, every corner of our school is designed to inspire greatness.
        </p>
      </motion.section>

      {/* Why Choose Us Section */}
      <motion.section 
        style={{ marginTop: '8rem' }}
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
      >
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-violet)' }}>Why We Stand Out</h3>
          <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>What makes EduPremium the preferred choice over others.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {[
            { title: "Personalized Mentorship", desc: "Unlike traditional schools, our 1:15 teacher-student ratio ensures every child receives focused attention and tailored guidance.", icon: "🎯" },
            { title: "Future-Ready Curriculum", desc: "We integrate coding, robotics, and financial literacy alongside standard academics to prepare students for tomorrow's challenges.", icon: "🚀" },
            { title: "Transparent Ecosystem", desc: "Our dedicated Parent Portal keeps you connected daily with real-time updates on remarks, scores, and activities.", icon: "📱" }
          ].map((item, i) => (
            <div key={i} className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center', borderRadius: '1.5rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{item.icon}</div>
              <h4 style={{ fontSize: '1.4rem', color: 'var(--primary-violet)', marginBottom: '1rem' }}>{item.title}</h4>
              <p style={{ opacity: 0.9, lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* School Activities */}
      <motion.section 
        style={{ marginTop: '8rem', background: 'var(--surface)', padding: '4rem', borderRadius: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
      >
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-violet)' }}>Vibrant School Activities</h3>
          <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>Education extends far beyond the classroom.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
          <div>
            <h4 style={{ fontSize: '1.5rem', color: 'var(--accent-yellow)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}><span>🎭</span> Arts & Culture</h4>
            <p style={{ opacity: 0.9, lineHeight: 1.6 }}>From classical dancing and choir singing to theatrical plays, our cultural clubs encourage students to express their creativity. Regular showcases allow parents to witness their child's artistic growth.</p>
          </div>
          <div>
            <h4 style={{ fontSize: '1.5rem', color: 'var(--accent-yellow)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}><span>🏆</span> Premium Athletics</h4>
            <p style={{ opacity: 0.9, lineHeight: 1.6 }}>Our sports programs are second to none. With Olympic-sized pools, indoor basketball courts, and professional coaching, we build resilience, teamwork, and physical excellence.</p>
          </div>
          <div>
            <h4 style={{ fontSize: '1.5rem', color: 'var(--accent-yellow)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}><span>🔬</span> STEM Labs</h4>
            <p style={{ opacity: 0.9, lineHeight: 1.6 }}>Hands-on learning is prioritized in our advanced science and robotics labs, encouraging analytical thinking and innovative problem-solving.</p>
          </div>
        </div>
      </motion.section>

      {/* Highlights: Convocation & Farewells */}
      <motion.section 
        style={{ marginTop: '8rem' }}
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
      >
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-violet)' }}>Unforgettable Memories</h3>
          <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>Highlights from our recent Convocations and Farewells.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          <div className="glass-panel" style={{ borderRadius: '1.5rem', overflow: 'hidden' }}>
            <div style={{ height: '250px', background: 'var(--surface-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ opacity: 0.5 }}>Convocation Image Placeholder</span>
            </div>
            <div style={{ padding: '2rem' }}>
              <h4 style={{ fontSize: '1.5rem', color: 'var(--primary-violet)', marginBottom: '0.5rem' }}>Class of 2025 Convocation</h4>
              <p style={{ opacity: 0.9 }}>Celebrating academic excellence. Over 80% of our graduates secured placements in top-tier global universities this year.</p>
            </div>
          </div>
          <div className="glass-panel" style={{ borderRadius: '1.5rem', overflow: 'hidden' }}>
            <div style={{ height: '250px', background: 'var(--surface-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ opacity: 0.5 }}>Farewell Image Placeholder</span>
            </div>
            <div style={{ padding: '2rem' }}>
              <h4 style={{ fontSize: '1.5rem', color: 'var(--primary-violet)', marginBottom: '0.5rem' }}>Senior Farewell Gala</h4>
              <p style={{ opacity: 0.9 }}>A heartfelt evening of music, dance, and awards as we bid adieu to our seniors, wishing them success in their future endeavors.</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Admission Process */}
      <motion.section 
        style={{ marginTop: '8rem', padding: '4rem 2rem', background: 'var(--primary-violet)', color: '#fff', borderRadius: '2rem' }}
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
      >
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h3 style={{ fontSize: '2.5rem', color: '#fff' }}>Simple Admission Process</h3>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Join our family in four easy steps.</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
          {[
            { step: "01", title: "Enquiry", desc: "Submit the online form to express your interest." },
            { step: "02", title: "Campus Visit", desc: "Tour our premium facilities and meet the educators." },
            { step: "03", title: "Interaction", desc: "A friendly assessment and interaction with the child." },
            { step: "04", title: "Enrollment", desc: "Complete the fee payment and welcome aboard!" }
          ].map((item, i) => (
            <div key={i} style={{ flex: '1 1 200px', background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '1rem', textAlign: 'center', backdropFilter: 'blur(5px)' }}>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--accent-yellow)', opacity: 0.8, marginBottom: '1rem' }}>{item.step}</div>
              <h4 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>{item.title}</h4>
              <p style={{ opacity: 0.9, fontSize: '0.95rem' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Quick Stats Section */}
      <motion.section 
        style={{ 
          display: 'flex', 
          flexWrap: 'wrap',
          justifyContent: 'space-around', 
          alignItems: 'center',
          marginTop: '6rem', 
          padding: '3rem',
          borderRadius: '2rem',
          gap: '2rem'
        }}
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
      >
        <div style={{ textAlign: 'center', background: 'var(--surface)', padding: '2rem', borderRadius: '1.5rem', flex: 1, minWidth: '200px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '3rem', margin: 0, color: 'var(--primary-violet)' }}>50+</h2>
          <p style={{ fontWeight: 600, color: 'var(--foreground)' }}>Expert Mentors</p>
        </div>
        <div style={{ textAlign: 'center', background: 'var(--surface)', padding: '2rem', borderRadius: '1.5rem', flex: 1, minWidth: '200px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '3rem', margin: 0, color: 'var(--accent-yellow)' }}>100%</h2>
          <p style={{ fontWeight: 600, color: 'var(--foreground)' }}>College Placement</p>
        </div>
        <div style={{ textAlign: 'center', background: 'var(--surface)', padding: '2rem', borderRadius: '1.5rem', flex: 1, minWidth: '200px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '3rem', margin: 0, color: 'var(--primary-violet)' }}>20+</h2>
          <p style={{ fontWeight: 600, color: 'var(--foreground)' }}>Extracurriculars</p>
        </div>
      </motion.section>
    </main>
  )
}
