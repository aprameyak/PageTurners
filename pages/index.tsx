import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <>
      <Head>
        <title>PageTurners - Your Reading Companion</title>
        <meta name="description" content="PageTurners - A mobile app for book lovers to track reading progress, join book clubs, and engage in discussions." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className={styles.container}>
        <header className={styles.header}>
          <nav className={styles.nav}>
            <div className={styles.logo}>
              <h1>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
                  <path d="M4 19.5C4 18.1193 5.11929 17 6.5 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6.5 2H20V22H6.5C5.11929 22 4 20.8807 4 19.5V4.5C4 3.11929 5.11929 2 6.5 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 7H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 11H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 15H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                PageTurners
              </h1>
            </div>
            <div className={styles.navLinks}>
              <Link href="/support" className={styles.navLink}>Support</Link>
              <Link href="/privacy" className={styles.navLink}>Privacy</Link>
            </div>
          </nav>
        </header>

        <main className={styles.main}>
          <section className={styles.hero}>
            <h1 className={styles.title}>
              Welcome to PageTurners
            </h1>
            <p className={styles.description}>
              Your ultimate reading companion for tracking progress, joining book clubs, and engaging in meaningful discussions.
            </p>
          </section>

          <section className={styles.features}>
            <div className={styles.featureGrid}>
              <div className={styles.feature}>
                <h3>📖 Reading Progress</h3>
                <p>Track your reading journey with detailed progress monitoring and goal setting.</p>
              </div>
              <div className={styles.feature}>
                <h3>👥 Book Clubs</h3>
                <p>Join or create book clubs to connect with fellow readers and share your thoughts.</p>
              </div>
              <div className={styles.feature}>
                <h3>💬 Discussions</h3>
                <p>Engage in meaningful conversations about your favorite books and discover new perspectives.</p>
              </div>
              <div className={styles.feature}>
                <h3>🗳️ Voting</h3>
                <p>Participate in book selection and club decisions through our voting system.</p>
              </div>
            </div>
          </section>

          <section className={styles.cta}>
            <h2>Ready to Start Your Reading Journey?</h2>
            <p>Download PageTurners today and join a community of passionate readers.</p>
            <div className={styles.downloadButtons}>
              <button className={styles.downloadBtn}>Download for iOS</button>
              <button className={styles.downloadBtn}>Download for Android</button>
            </div>
          </section>
        </main>

        <footer className={styles.footer}>
          <div className={styles.footerContent}>
            <p>&copy; 2024 PageTurners. All rights reserved.</p>
            <div className={styles.footerLinks}>
              <Link href="/support">Support</Link>
              <Link href="/privacy">Privacy Policy</Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
