import { notFound } from 'next/navigation';
import styles from './page.module.css';
import { getCategories, getTemplatesByCategory } from '@/data/api';
import TemplateCard from '@/components/TemplateCard';

export const revalidate = 60;

export default async function CategoryDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const categories = await getCategories();
  const category = categories.find(c => c.id === id);
  
  if (!category) {
    notFound();
  }

  const categoryTemplates = await getTemplatesByCategory(id);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>{category.name} Templates</h1>
        <p className={styles.subtitle}>
          Temukan {categoryTemplates.length} template terbaik untuk kategori {category.name}.
        </p>
      </div>

      {categoryTemplates.length > 0 ? (
        <div className={styles.grid}>
          {categoryTemplates.map(template => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p>Belum ada template di kategori ini.</p>
        </div>
      )}
    </div>
  );
}
