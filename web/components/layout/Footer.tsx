import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Instagram, Linkedin } from 'lucide-react'; 
import styles from './Footer.module.css';

export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <div className={styles.footerWrapper}>
      {/* Coolest Club Section */}
      <section className={styles.clubSection}>
        <h2 className={styles.clubTitle}>{t('clubTitle')}</h2>
        <div className={styles.logosGrid}>
          {/* Placeholder for Logos - In real app, use <Image> */}
          <span className={styles.logoPlaceholder}>Fúria</span>
          <span className={styles.logoPlaceholder}>CALLIE</span>
          <span className={styles.logoPlaceholder}>QUEEN</span>
          <span className={styles.logoPlaceholder}>honey</span>
          <span className={styles.logoPlaceholder}>GABRIEL BUSATTA</span>
          <span className={styles.logoPlaceholder}>TATI RAMOS</span>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className={styles.newsletterSection}>
        <p className={styles.newsletterText}>
          {t('newsletterTitle', { defaultMessage: "Seja a primeira a saber novidades Coolest sobre moda, marketing e comportamento" })}
        </p>
        <form className={styles.newsletterForm}>
          <input type="text" placeholder={t('namePlaceholder')} className={styles.input} />
          <input type="email" placeholder={t('emailPlaceholder')} className={styles.input} />
          <button type="button" className={styles.subscribeButton}>{t('subscribeButton')}</button>
        </form>
      </section>

      {/* Main Footer */}
      <footer className={styles.mainFooter}>
        <div className={styles.container}>
          {/* Left Column: Links & Contact */}
          <div className={styles.column}>
            <Link href="/">{t('home')}</Link>
            <Link href="/contact">{t('contact')}</Link>
            <Link href="/team">{t('team')}</Link>
            <br />
            <a href={`mailto:${t('email')}`}>{t('email')}</a>
            <a href="tel:+5548988284887">{t('phone')}</a>
          </div>

          {/* Middle Column: Copyright/Branding */}
          <div className={styles.column} style={{ alignItems: 'center', justifyContent: 'flex-end', color: '#F4CA78' }}>
             {/* Center space */}
          </div>

          {/* Right Column: Policies & Socials */}
          <div className={styles.column} style={{ alignItems: 'flex-end' }}>
               <p>
                {t('privacy')} <strong>{t('clickHere')}</strong>
               </p>
               <p>
                {t('cookies')} <strong>{t('clickHere')}</strong>
               </p>
               <div className={styles.socialIcons}>
                  <Instagram color="#FFC0CB" />
                  <div style={{ width: 24, height: 24, borderRadius: '50%', border: '2px solid #FFC0CB', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFC0CB', fontWeight: 'bold', fontSize: 12 }}>P</div>
               </div>
          </div>
        </div>

        <div className={styles.copyright}>
          {t('copyright')}
        </div>
      </footer>
    </div>
  );
}
