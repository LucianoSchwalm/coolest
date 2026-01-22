import { useTranslations } from 'next-intl';
import styles from './ServicesGrid.module.css';

export default function ServicesGrid() {
  const t = useTranslations('Home.services');
  const tHome = useTranslations('Home');

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{tHome('whatWeDo')}</h2>
      
      <div className={styles.grid}>
        {/* Card 1: Social Media */}
        <div className={styles.card}>
          <div className={styles.imageContainer}>
             {/* <Image ... /> Placeholder */}
             <div style={{width: '100%', height: '100%', background: 'url(/runway1.jpg) center/cover'}} />
          </div>
          <div className={styles.cardContent}>
            <span className={styles.cardTitleBadge}>{t('socialMedia.title')}</span>
            <p className={styles.description}>{t('socialMedia.description')}</p>
            <a href="#" className={styles.link}>{t('socialMedia.link')}</a>
          </div>
        </div>

        {/* Card 2: Branding */}
        <div className={styles.card}>
          <div className={styles.imageContainer}>
             <div style={{width: '100%', height: '100%', background: 'url(/closet.jpg) center/cover'}} />
          </div>
           <div className={styles.cardContent}>
            <span className={styles.cardTitleBadge}>{t('branding.title')}</span>
            <p className={styles.description}>{t('branding.description')}</p>
            <a href="#" className={styles.link}>{t('branding.link')}</a>
          </div>
        </div>

        {/* Card 3: Creative Direction */}
        <div className={styles.card}>
           <div className={styles.imageContainer}>
             <div style={{width: '100%', height: '100%', background: 'url(/studio.jpg) center/cover'}} />
          </div>
           <div className={styles.cardContent}>
            <span className={styles.cardTitleBadge}>{t('creativeDirection.title')}</span>
            <p className={styles.description}>{t('creativeDirection.description')}</p>
            <a href="#" className={styles.link}>{t('creativeDirection.link')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
