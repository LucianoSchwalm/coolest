import { useTranslations } from 'next-intl';
import styles from '../page.module.css';
import ServicesGrid from '@/components/home/ServicesGrid';
import TargetAudience from '@/components/home/TargetAudience';
import CasesSection from '@/components/home/CasesSection';

export default function Home() {
  const t = useTranslations('Home');

  return (
    <main>
      {/* Hero Section */}
      <section className={styles.hero}>
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className={styles.heroVideo}
        >
          <source src="/banner-site.mov" type="video/quicktime" />
          <source src="/banner-site.mov" type="video/mp4" />
        </video>
        <div className={styles.heroOverlay}>
          <button className={styles.heroButton}>{t('heroButton')}</button>
        </div>
      </section>

      <ServicesGrid />
      
      <TargetAudience />
      
      <CasesSection />
      
      {/* Scroll Stopping Section */}
      {/* Scroll Stopping Section */}
      <section style={{ width: '100%', display: 'flex' }}>
        <img 
          src="/scroll-stopping.jpg" 
          alt="Not Just Pretty. Scroll Stopping." 
          style={{ width: '100%', height: 'auto', display: 'block' }} 
        />
      </section>
    </main>
  );
}
