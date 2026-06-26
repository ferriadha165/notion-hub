import Link from 'next/link';
import styles from './page.module.css';
import { getCategories } from '@/data/api';

export const revalidate = 60;

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>All Categories</h1>
        <p className={styles.subtitle}>Jelajahi template berdasarkan kategori yang kamu butuhkan.</p>
      </div>

      <div className={styles.grid}>
        {categories.map(category => (
          <Link key={category.id} href={`/categories/${category.id}`} className={`${styles.card} hover-lift`}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon}>📁</span>
            </div>
            <h2 className={styles.categoryName}>{category.name}</h2>
            <p className={styles.count}>{category.count} Templates</p>
          </Link>
        ))}
        {categories.length === 0 && <p>Belum ada kategori.</p>}
      </div>
    </div>
  );
}
