import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import { getTemplateById, getTemplatesByCategory } from '@/data/api';
import TemplateCard from '@/components/TemplateCard';

export const revalidate = 60;

export default async function TemplateDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const template = await getTemplateById(id);
  
  if (!template) {
    notFound();
  }

  const allCategoryTemplates = await getTemplatesByCategory(template.category);
  const relatedTemplates = allCategoryTemplates.filter(t => t.id !== template.id).slice(0, 3);

  return (
    <div className={styles.container}>
      {/* Header & Meta */}
      <div className={styles.header}>
        <div className={styles.category}>{template.category}</div>
        <h1 className={styles.title}>{template.name}</h1>
        <div className={styles.meta}>
          <div className={styles.rating}>
            <span className={styles.star}>⭐</span>
            <span>{Number(template.rating).toFixed(1)} ({template.reviews} reviews)</span>
          </div>
          <div className={styles.downloads}>
            <span className={styles.icon}>⬇️</span>
            <span>{template.downloads.toLocaleString()} downloads</span>
          </div>
          <div className={styles.creator}>
            By <strong>{template.creator}</strong>
          </div>
        </div>
      </div>

      <div className={styles.mainLayout}>
        {/* Left Column: Gallery & Details */}
        <div className={styles.leftColumn}>
          <div className={styles.gallery}>
            <img src={template.thumbnail || '/template1.png'} alt={template.name} className={styles.mainImage} />
            <div className={styles.thumbnailList}>
              <div className={`${styles.thumbnail} ${styles.active}`}><img src={template.thumbnail || '/template1.png'} alt="preview" /></div>
            </div>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Description</h2>
            <p className={styles.description}>{template.description}</p>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Features</h2>
            <ul className={styles.featuresList}>
              {template.features && template.features.map((feature, i) => (
                <li key={i} className={styles.featureItem}>
                  <span className={styles.checkIcon}>✓</span> {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>How To Use</h2>
            <ol className={styles.stepsList}>
              <li>Click "Duplicate Template" to open the template in your Notion workspace.</li>
              <li>Click "Duplicate" in the top right corner of Notion.</li>
              <li>Start customizing the template for your own needs.</li>
            </ol>
          </div>
        </div>

        {/* Right Column: CTA & Price */}
        <div className={styles.rightColumn}>
          <div className={styles.actionCard}>
            <div className={styles.priceContainer}>
              {template.isFree ? (
                <span className={styles.price}>Free</span>
              ) : (
                <span className={styles.price}>${template.price}</span>
              )}
            </div>
            
            <a href={template.notion_url || "#"} target="_blank" rel="noopener noreferrer" className={`${styles.duplicateBtn} hover-lift`} style={{display: 'block'}}>
              Duplicate Template
            </a>
            
            <p className={styles.actionNote}>
              You will be redirected to Notion to duplicate this template to your workspace.
            </p>
            
            <div className={styles.guarantee}>
              <span className={styles.icon}>🔒</span> Secure checkout & instant access
            </div>
          </div>
        </div>
      </div>

      {/* Related Templates */}
      {relatedTemplates.length > 0 && (
        <div className={styles.relatedSection}>
          <h2 className={styles.sectionTitle}>Related Templates</h2>
          <div className={styles.grid}>
            {relatedTemplates.map(t => (
              <TemplateCard key={t.id} template={t} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
