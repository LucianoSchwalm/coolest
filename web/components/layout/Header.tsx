import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';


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
    <header className="sticky top-0 z-100 bg-brand-pink text-brand-black py-4 px-[5%] flex justify-between items-center border-b-2 border-brand-blue">
      <div className="flex items-center">
        <Link href="/">
          <div className="w-10 h-10 bg-brand-blue rounded-full text-white flex justify-center items-center font-bold text-2xl">C</div>
        </Link>
      </div>
      
      <nav className="hidden md:flex gap-8">
        {navItems.map((item) => (
          <Link key={item.key} href={item.href} className="text-brand-black font-bold text-sm uppercase tracking-wide hover:opacity-70 transition-opacity">
            {t(item.key)}
          </Link>
        ))}
      </nav>
      <LanguageSwitcher />
    </header>
  );
}
