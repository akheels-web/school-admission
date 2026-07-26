"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import styles from './page.module.css'
import Link from 'next/link'

export default function AdmissionsPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // In a real app, this would POST to /api/admissions
    // which corresponds to the Payload Admissions collection
    setSubmitted(true)
  }

  return (
    <main className={styles.container}>
      <motion.div 
        className={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link href="/" style={{ color: 'var(--primary-violet)', textDecoration: 'none', fontWeight: 'bold', marginBottom: '2rem', display: 'inline-block' }}>
          &larr; Back to Home
        </Link>
        <h1 className={styles.title}>Begin Your Journey</h1>
        <p className={styles.subtitle}>Fill out the enquiry form below to start the admission process. Our team will review your application.</p>
      </motion.div>

      {submitted ? (
        <motion.div 
          className={`glass-panel ${styles.successMessage}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className={styles.successIcon}>🎉</div>
          <h2 style={{ color: 'var(--primary-violet)', marginBottom: '1rem' }}>Enquiry Submitted!</h2>
          <p>Thank you for your interest. Your application is now <strong>Under Review</strong>. We will contact you shortly via email with the next steps.</p>
        </motion.div>
      ) : (
        <motion.form 
          className={`glass-panel ${styles.formPanel}`}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className={styles.formGroup}>
            <label className={styles.label}>Applicant Full Name</label>
            <input type="text" className={styles.input} required placeholder="Child's full name" />
          </div>
          
          <div className={styles.formGroup}>
            <label className={styles.label}>Parent/Guardian Full Name</label>
            <input type="text" className={styles.input} required placeholder="Your full name" />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Email Address</label>
            <input type="email" className={styles.input} required placeholder="For communication & login invites" />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Phone Number</label>
            <input type="tel" className={styles.input} required placeholder="+1 (555) 000-0000" />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Grade Applied For</label>
            <select className={styles.input} required>
              <option value="">Select Grade</option>
              {[1,2,3,4,5,6,7,8,9,10,11,12].map(grade => (
                <option key={grade} value={grade}>Grade {grade}</option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Additional Notes / Questions</label>
            <textarea className={styles.textarea} placeholder="Any specific requirements or questions?"></textarea>
          </div>

          <button type="submit" className={styles.submitBtn}>
            Submit Admission Enquiry
          </button>
        </motion.form>
      )}
    </main>
  )
}
