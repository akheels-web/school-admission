"use client"

import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--background-dark)', color: 'var(--foreground-dark)', padding: '4rem 2rem 2rem 2rem', marginTop: 'auto' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
        
        {/* School Info & SEO Links */}
        <div>
          <h2 style={{ color: 'var(--primary-violet-light)', marginBottom: '1rem', fontWeight: 800 }}>EduPremium</h2>
          <p style={{ opacity: 0.8, marginBottom: '1.5rem', lineHeight: 1.6 }}>Empowering the next generation through holistic education and premium facilities.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Link href="/about" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}>About Us</Link>
            <Link href="/admissions" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}>Admissions Process</Link>
            <Link href="/academics" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}>Academics Curriculum</Link>
            <Link href="/privacy" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}>Privacy Policy</Link>
          </div>
        </div>

        {/* Quick Contact Form */}
        <div>
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-yellow)' }}>Quick Contact</h3>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} onSubmit={(e) => { e.preventDefault(); alert("Sent!"); }}>
            <input type="text" placeholder="Your Name" required style={{ padding: '0.8rem', borderRadius: '0.5rem', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff' }} />
            <input type="email" placeholder="Your Email" required style={{ padding: '0.8rem', borderRadius: '0.5rem', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff' }} />
            <textarea placeholder="Message" required style={{ padding: '0.8rem', borderRadius: '0.5rem', border: 'none', background: 'rgba(255,255,255,0.1)', color: '#fff', minHeight: '80px' }}></textarea>
            <button type="submit" style={{ background: 'var(--primary-violet)', color: '#fff', border: 'none', padding: '0.8rem', borderRadius: '0.5rem', fontWeight: 'bold', cursor: 'pointer' }}>Send Message</button>
          </form>
        </div>

        {/* Map & Address */}
        <div>
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-yellow)' }}>Find Us</h3>
          <p style={{ opacity: 0.8, marginBottom: '1rem' }}>123 Education Lane<br/>Knowledge City, CA 90210<br/>Phone: (555) 123-4567</p>
          <div style={{ width: '100%', height: '150px', background: '#333', borderRadius: '0.5rem', overflow: 'hidden' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d3151.83543450937!2d144.9537353153162!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sus!4v1611818223910!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', opacity: 0.6, fontSize: '0.9rem' }}>
        &copy; {new Date().getFullYear()} EduPremium School. All rights reserved.
      </div>
    </footer>
  )
}
