import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Notion<span className="gradient-text">Hub</span>
        </Link>
        <div className={styles.searchBar}>
          <input type="text" placeholder="Search templates..." className={styles.searchInput} />
        </div>
        <nav className={styles.nav}>
          <Link href="/templates" className={styles.navLink}>Explore Templates</Link>
          <Link href="/categories" className={styles.navLink}>Categories</Link>
          <Link href="/submit" className={styles.navLink}>Submit Template</Link>
        </nav>
        <div className={styles.auth}>
          <Link href="/login" className={styles.loginBtn}>Login</Link>
          <Link href="/register" className={styles.registerBtn}>Register</Link>
        </div>
      </div>
    </header>
  );
}
