import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/Privacy.module.css'

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - PageTurners</title>
        <meta name="description" content="Privacy Policy for PageTurners app" />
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
              <Link href="/support" className={styles.navLink}>Support</Link>
              <Link href="/privacy" className={`${styles.navLink} ${styles.active}`}>Privacy</Link>
            </div>
          </nav>
        </header>

        <main className={styles.main}>
          <div className={styles.content}>
            <h1 className={styles.title}>Privacy Policy</h1>
            <p className={styles.lastUpdated}>Last updated: December 2024</p>
            
            <section className={styles.section}>
              <h2>1. Information We Collect</h2>
              <p>PageTurners collects the following types of information:</p>
              <ul>
                <li><strong>Account Information:</strong> Email address, username, and profile information you provide</li>
                <li><strong>Reading Data:</strong> Books you're reading, progress tracking, and reading goals</li>
                <li><strong>Club Activity:</strong> Book club memberships, discussions, and voting participation</li>
                <li><strong>Usage Data:</strong> App usage patterns and feature interactions</li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>2. How We Use Your Information</h2>
              <p>We use your information to:</p>
              <ul>
                <li>Provide and improve our reading tracking services</li>
                <li>Enable book club functionality and discussions</li>
                <li>Personalize your reading experience</li>
                <li>Send important updates about the app</li>
                <li>Analyze usage patterns to improve our services</li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>3. Information Sharing</h2>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share information only in the following circumstances:</p>
              <ul>
                <li>With your explicit consent</li>
                <li>To comply with legal obligations</li>
                <li>To protect our rights and prevent fraud</li>
                <li>With service providers who assist in app operations (under strict confidentiality agreements)</li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>4. Data Security</h2>
              <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes:</p>
              <ul>
                <li>Encryption of data in transit and at rest</li>
                <li>Regular security assessments</li>
                <li>Access controls and authentication</li>
                <li>Secure data storage practices</li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>5. Your Rights</h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access your personal data</li>
                <li>Correct inaccurate information</li>
                <li>Delete your account and associated data</li>
                <li>Export your reading data</li>
                <li>Opt out of non-essential communications</li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>6. Data Retention</h2>
              <p>We retain your information for as long as your account is active or as needed to provide services. You may delete your account at any time, and we will remove your personal data within 30 days of account deletion.</p>
            </section>

            <section className={styles.section}>
              <h2>7. Children's Privacy</h2>
              <p>PageTurners is not intended for children under 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected such information, we will take steps to delete it.</p>
            </section>

            <section className={styles.section}>
              <h2>8. Changes to This Policy</h2>
              <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.</p>
            </section>

            <section className={styles.section}>
              <h2>9. Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at:</p>
              <p>
                <strong>Email:</strong> <a href="mailto:aprameyakannan@gmail.com">aprameyakannan@gmail.com</a>
              </p>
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
