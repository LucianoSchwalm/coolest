"use client"
import { usePathname, useRouter } from "../../navigation";
import { useLocale } from "next-intl";
import { useTransition } from "react";
import styles from "./Header.module.css"; // Reuse header styles or create new

const FlagBR = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 50" width="24" height="16">
    <rect fill="#009b3a" width="72" height="50"/>
    <path fill="#fedf00" d="M36,44L4,25L36,6l32,19L36,44z"/>
    <circle fill="#002776" cx="36" cy="25" r="13"/>
    <path fill="none" stroke="#fff" strokeWidth="1.5" d="M26,29c3,2,8,2,16-2"/>
  </svg>
);

const FlagUS = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7410 3900" width="24" height="12.6">
    <rect fill="#b22234" width="7410" height="3900"/>
    <path fill="#3c3b6e" d="M0,0h2964v2100H0z"/>
    <g fill="#fff">
      <rect y="300" width="7410" height="300"/>
      <rect y="900" width="7410" height="300"/>
      <rect y="1500" width="7410" height="300"/>
      <rect y="2100" width="7410" height="300"/>
      <rect y="2700" width="7410" height="300"/>
      <rect y="3300" width="7410" height="300"/>
    </g>
    <g fill="#fff">
      {/* Simplified stars for MVP */}
      <circle cx="200" cy="200" r="100" />
      <circle cx="1000" cy="200" r="100" />
    </g>
  </svg>
);

const FlagES = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 750 500" width="24" height="16">
    <rect fill="#AA151B" width="750" height="500"/>
    <rect fill="#F1BF00" y="125" width="750" height="250"/>
  </svg>
);

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();

  const onSelectChange = (nextLocale: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div style={{ display: "flex", gap: "1rem", marginLeft: "2rem", alignItems: "center" }}>
      <button 
        onClick={() => onSelectChange("pt")}
        style={{ 
          opacity: locale === "pt" ? 1 : 0.4, 
          background: "none", border: "none", cursor: "pointer", padding: 0,
          transform: locale === "pt" ? "scale(1.2)" : "scale(1)",
          transition: "all 0.2s"
        }}
        title="Português"
      >
        <FlagBR />
      </button>
      <button 
        onClick={() => onSelectChange("en")}
        style={{ 
          opacity: locale === "en" ? 1 : 0.4, 
          background: "none", border: "none", cursor: "pointer", padding: 0,
          transform: locale === "en" ? "scale(1.2)" : "scale(1)",
          transition: "all 0.2s"
        }}
        title="English"
      >
        <FlagUS />
      </button>
      <button 
        onClick={() => onSelectChange("es")}
        style={{ 
          opacity: locale === "es" ? 1 : 0.4, 
          background: "none", border: "none", cursor: "pointer", padding: 0,
          transform: locale === "es" ? "scale(1.2)" : "scale(1)",
          transition: "all 0.2s"
        }}
        title="Español"
      >
        <FlagES />
      </button>
    </div>
  );
}
