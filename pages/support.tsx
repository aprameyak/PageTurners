import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/Support.module.css'

export default function Support() {
  return (
    <>
      <Head>
        <title>Support - PageTurners</title>
        <meta name="description" content="Get help and support for PageTurners app" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className={styles.container}>
        <header className={styles.header}>
          <nav className={styles.nav}>
            <div className={styles.logo}>
              <Link href="/" className={styles.logoLink}>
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
              </Link>
            </div>
            <div className={styles.navLinks}>
              <Link href="/" className={styles.navLink}>Home</Link>
              <Link href="/support" className={`${styles.navLink} ${styles.active}`}>Support</Link>
              <Link href="/privacy" className={styles.navLink}>Privacy</Link>
            </div>
          </nav>
        </header>

        <main className={styles.main}>
          <div className={styles.content}>
            <h1 className={styles.title}>Support</h1>
            
            <section className={styles.contactSection}>
              <h2>Get in Touch</h2>
              <p>Need help with PageTurners? We're here to assist you!</p>
              
              <div className={styles.contactInfo}>
                <div className={styles.contactMethod}>
                  <h3>📧 Email Support</h3>
                  <p>For technical support, feature requests, or general inquiries:</p>
                  <a href="mailto:aprameyakannan@gmail.com" className={styles.emailLink}>
                    aprameyakannan@gmail.com
                  </a>
                </div>
              </div>
            </section>

            <section className={styles.faqSection}>
              <h2>Frequently Asked Questions</h2>
              
              <div className={styles.faq}>
                <h3>How do I track my reading progress?</h3>
                <p>Use the Progress screen in the app to log your reading sessions and set reading goals.</p>
              </div>
              
              <div className={styles.faq}>
                <h3>How can I join a book club?</h3>
                <p>Navigate to the Clubs screen to browse available book clubs or create your own.</p>
              </div>
              
              <div className={styles.faq}>
                <h3>How does the voting system work?</h3>
                <p>Club members can vote on book selections and club decisions through the Voting screen.</p>
              </div>
              
              <div className={styles.faq}>
                <h3>Can I create my own book club?</h3>
                <p>Yes! You can create and manage your own book club from the Clubs screen.</p>
              </div>
            </section>

            <section className={styles.responseTime}>
              <h2>Response Time</h2>
              <p>We typically respond to support emails within 24-48 hours during business days.</p>
            </section>
          </div>
        </main>

        <footer className={styles.footer}>
          <div className={styles.footerContent}>
            <p>&copy; 2024 PageTurners. All rights reserved.</p>
            <div className={styles.footerLinks}>
              <Link href="/">Home</Link>
              <Link href="/support">Support</Link>
              <Link href="/privacy">Privacy Policy</Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
