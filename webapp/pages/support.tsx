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
        <div className={styles.backButton}>
          <Link href="/" className={styles.backLink}>
            ← Back to Home
          </Link>
        </div>

        <main className={styles.main}>
          <div className={styles.content}>
            <div className={styles.pageButtons}>
              <Link href="/support" className={`${styles.pageButton} ${styles.active}`}>Support</Link>
              <Link href="/privacy" className={styles.pageButton}>Privacy</Link>
            </div>
            <h1 className={styles.title}>Support</h1>
            
            <section className={styles.contactSection}>
              <h2>Get in Touch</h2>
              <p>Need help with PageTurners? We&apos;re here to assist you!</p>
              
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
