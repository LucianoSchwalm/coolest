import { useTranslations } from 'next-intl';
import styles from './TargetAudience.module.css';

export default function TargetAudience() {
  const t = useTranslations('Home.targetAudience');

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{t('title')}</h2>
      
      <div className={styles.blockBlue}>
        {t('item1')}
      </div>
      
      <div className={styles.blockPink}>
        {t('item2')}
      </div>
      
      <div className={styles.blockWhite}>
        {t('item3')}
      </div>
      
      <div className={styles.blockDark}>
        {t('item4')}
      </div>

      <div className={styles.finalCta}>
        <p className={styles.finalText}>{t('bottomText')}</p>
        <a href="/contact" className={styles.workButton}>{t('workWithUs')}</a>
      </div>
    </section>
  );
}
