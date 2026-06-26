import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.column}>
          <h3 className={styles.logo}>Notion<span className="gradient-text">Hub</span></h3>
          <p className={styles.description}>
            The best place to discover, evaluate, and duplicate high-quality Notion templates for your productivity and business.
          </p>
        </div>
        <div className={styles.column}>
          <h4 className={styles.title}>Platform</h4>
          <Link href="/templates" className={styles.link}>Browse Templates</Link>
          <Link href="/categories" className={styles.link}>Categories</Link>
          <Link href="/submit" className={styles.link}>Submit Template</Link>
        </div>
        <div className={styles.column}>
          <h4 className={styles.title}>Legal</h4>
          <Link href="/about" className={styles.link}>About Us</Link>
          <Link href="/contact" className={styles.link}>Contact</Link>
          <Link href="/terms" className={styles.link}>Terms of Service</Link>
          <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} NotionHub. All rights reserved.</p>
      </div>
    </footer>
  );
}
