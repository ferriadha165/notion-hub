import Link from "next/link";
import styles from "./page.module.css";
import { getCategories, getTemplates } from "@/data/api";
import TemplateCard from "@/components/TemplateCard";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  const categories = await getCategories();
  const templates = await getTemplates();
  const featuredTemplates = templates.slice(0, 3);
  
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Temukan Template Notion Terbaik <br />
            Dalam Hitungan <span className="gradient-text">Detik</span>
          </h1>
          <p className={styles.subtitle}>
            50+ template siap pakai untuk produktivitas, CRM, bisnis, konten, keuangan, dan berbagai kebutuhan lainnya.
          </p>
          <div className={styles.heroActions}>
            <Link href="/templates" className={`${styles.primaryBtn} hover-lift`}>Explore Templates</Link>
            <Link href="/categories" className={`${styles.secondaryBtn} hover-lift`}>Browse Categories</Link>
          </div>
        </div>
      </section>

      {/* Featured Templates */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Templates</h2>
          <Link href="/templates" className={styles.viewAll}>View All &rarr;</Link>
        </div>
        <div className={styles.grid}>
          {featuredTemplates.map(template => (
            <TemplateCard key={template.id} template={template} />
          ))}
          {featuredTemplates.length === 0 && <p>Belum ada template yang tersedia.</p>}
        </div>
      </section>

      {/* Popular Categories */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Popular Categories</h2>
          <Link href="/categories" className={styles.viewAll}>View All &rarr;</Link>
        </div>
        <div className={styles.categoryGrid}>
          {categories.slice(0, 6).map(category => (
            <Link key={category.id} href={`/categories/${category.id}`} className={`${styles.categoryCard} hover-lift`}>
              <h3 className={styles.categoryName}>{category.name}</h3>
              <p className={styles.categoryCount}>{category.count} Templates</p>
            </Link>
          ))}
          {categories.length === 0 && <p>Kategori belum tersedia.</p>}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Punya Template Notion yang Bagus?</h2>
          <p className={styles.ctaSubtitle}>
            Bagikan template buatanmu ke ribuan pengguna NotionHub lainnya.
          </p>
          <Link href="/submit" className={`${styles.primaryBtn} hover-lift`}>Submit Template Sekarang</Link>
        </div>
      </section>
    </div>
  );
}
