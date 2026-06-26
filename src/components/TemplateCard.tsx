import Link from 'next/link';
import Image from 'next/image';
import styles from './TemplateCard.module.css';
import { Template } from '@/data/mockData';

export default function TemplateCard({ template }: { template: Template }) {
  return (
    <div className={`${styles.card} hover-lift`}>
      <div className={styles.imageContainer}>
        {/* Using standard img for mock data to avoid Next.js domains config issues */}
        <img 
          src={template.thumbnail} 
          alt={template.name} 
          className={styles.image}
        />
        <div className={styles.badge}>
          {template.isFree ? 'Free' : `$${template.price}`}
        </div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.category}>{template.category}</div>
        <h3 className={styles.title}>{template.name}</h3>
        
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.icon}>⭐</span>
            <span>{template.rating.toFixed(1)} ({template.reviews})</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.icon}>⬇️</span>
            <span>{template.downloads.toLocaleString()}</span>
          </div>
        </div>
        
        <div className={styles.footer}>
          <div className={styles.creator}>by {template.creator}</div>
          <Link href={`/templates/${template.id}`} className={styles.button}>
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
