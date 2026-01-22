import Link from 'next/link';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Header.module.css';

export default function Header() {
  const t = useTranslations('Navigation');

  const navItems = [
    { key: 'about', href: '/about' },
    { key: 'portfolio', href: '/portfolio' },
    { key: 'services', href: '/services' },
    { key: 'products', href: '/products' },
    { key: 'contact', href: '/contact' },
    { key: 'fashionWeek', href: '/fashion-week' },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <Link href="/">
          <div className={styles.logoCircle}>C</div>
        </Link>
      </div>
      
      <nav className={styles.nav}>
        {navItems.map((item) => (
          <Link key={item.key} href={item.href} className={styles.navLink}>
            {t(item.key)}
          </Link>
        ))}
      </nav>
      <LanguageSwitcher />
    </header>
  );
}
