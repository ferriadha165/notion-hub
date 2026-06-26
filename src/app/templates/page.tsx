import styles from './page.module.css';
import { getCategories, getTemplates } from '@/data/api';
import TemplateCard from '@/components/TemplateCard';

export const revalidate = 60;

export default async function TemplatesPage() {
  const categories = await getCategories();
  const templates = await getTemplates();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Explore Templates</h1>
        <p className={styles.subtitle}>Temukan template Notion yang sesuai dengan kebutuhanmu.</p>
      </div>

      <div className={styles.layout}>
        {/* Sidebar Filters */}
        <aside className={styles.sidebar}>
          <div className={styles.filterSection}>
            <h3 className={styles.filterTitle}>Kategori</h3>
            <ul className={styles.filterList}>
              <li className={styles.filterItem}>
                <label className={styles.label}>
                  <input type="radio" name="category" defaultChecked /> Semua
                </label>
              </li>
              {categories.map(cat => (
                <li key={cat.id} className={styles.filterItem}>
                  <label className={styles.label}>
                    <input type="radio" name="category" /> {cat.name}
                  </label>
                </li>
              ))}
            </ul>
          </div>
          
          <div className={styles.filterSection}>
            <h3 className={styles.filterTitle}>Harga</h3>
            <ul className={styles.filterList}>
              <li className={styles.filterItem}>
                <label className={styles.label}>
                  <input type="radio" name="price" defaultChecked /> Semua
                </label>
              </li>
              <li className={styles.filterItem}>
                <label className={styles.label}>
                  <input type="radio" name="price" /> Gratis
                </label>
              </li>
              <li className={styles.filterItem}>
                <label className={styles.label}>
                  <input type="radio" name="price" /> Premium
                </label>
              </li>
            </ul>
          </div>
        </aside>

        {/* Template Grid */}
        <div className={styles.mainContent}>
          <div className={styles.controls}>
            <p className={styles.resultCount}>{templates.length} templates ditemukan</p>
            <select className={styles.sortSelect}>
              <option>Paling Populer</option>
              <option>Rating Tertinggi</option>
              <option>Terbaru</option>
            </select>
          </div>
          
          <div className={styles.grid}>
            {templates.map(template => (
              <TemplateCard key={template.id} template={template} />
            ))}
            {templates.length === 0 && <p>Belum ada template.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
