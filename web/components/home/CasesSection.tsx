import { useTranslations } from 'next-intl';
import styles from './CasesSection.module.css';

export default function CasesSection() {
  const t = useTranslations('Home.cases');

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{t('title')}</h2>
      
      <div className={styles.grid}>
        {/* Case 1 */}
        <div className={styles.caseItem}>
           <div className={styles.imagePlaceholder} />
           <p className={styles.caseLabel}>{t('case1')}</p>
        </div>

        {/* Case 2 */}
        <div className={styles.caseItem}>
           <div className={styles.imagePlaceholder} />
           <p className={styles.caseLabel}>{t('case2')}</p>
        </div>

        {/* Case 3 */}
        <div className={styles.caseItem}>
           <div className={styles.imagePlaceholder} />
           <p className={styles.caseLabel}>{t('case3')}</p>
        </div>
      </div>

      <a href="/portfolio" className={styles.portfolioLink}>{t('portfolioLink')}</a>
    </section>
  );
}
