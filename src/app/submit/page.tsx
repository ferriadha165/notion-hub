import styles from './page.module.css';
import { submitTemplate } from './actions';

export default function SubmitPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Submit Template</h1>
        <p className={styles.subtitle}>Bagikan template Notion buatanmu ke komunitas NotionHub.</p>
      </div>

      <div className={styles.formContainer}>
        <form action={submitTemplate} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="name">Nama Template</label>
            <input type="text" id="name" name="name" className={styles.input} placeholder="Contoh: Ultimate Life Planner" required />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="category">Kategori</label>
            <select id="category" name="category" className={styles.input} required>
              <option value="">Pilih Kategori</option>
              <option value="productivity">Productivity</option>
              <option value="crm">CRM</option>
              <option value="finance">Finance</option>
              <option value="content">Content</option>
              <option value="business">Business</option>
              <option value="learning">Learning</option>
              <option value="startup">Startup</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="description">Deskripsi</label>
            <textarea id="description" name="description" className={styles.textarea} rows={5} placeholder="Jelaskan fungsi dan manfaat template ini..." required></textarea>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="url">Link Notion (Duplicate URL)</label>
            <input type="url" id="url" name="url" className={styles.input} placeholder="https://notion.so/..." required />
          </div>

          <div className={styles.row}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="priceType">Jenis Template</label>
              <select id="priceType" name="priceType" className={styles.input} required>
                <option value="free">Gratis</option>
                <option value="premium">Premium / Berbayar</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="price">Harga (USD)</label>
              <input type="number" id="price" name="price" className={styles.input} placeholder="0" min="0" step="0.01" />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Thumbnail / Screenshot</label>
            <div className={styles.uploadBox}>
              <span className={styles.uploadIcon}>📷</span>
              <p>Upload file belum tersedia di versi ini.</p>
              <p className={styles.uploadHint}>Kami akan menggunakan thumbnail default.</p>
            </div>
          </div>

          <button type="submit" className={`${styles.submitBtn} hover-lift`}>
            Kirim Template
          </button>
        </form>
      </div>
    </div>
  );
}
