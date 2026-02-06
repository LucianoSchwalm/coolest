import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const aileron = localFont({
  src: [
    { path: '../../public/fonts/aileron/Aileron-Thin.otf', weight: '100', style: 'normal' },
    { path: '../../public/fonts/aileron/Aileron-ThinItalic.otf', weight: '100', style: 'italic' },
    { path: '../../public/fonts/aileron/Aileron-UltraLight.otf', weight: '200', style: 'normal' },
    { path: '../../public/fonts/aileron/Aileron-UltraLightItalic.otf', weight: '200', style: 'italic' },
    { path: '../../public/fonts/aileron/Aileron-Light.otf', weight: '300', style: 'normal' },
    { path: '../../public/fonts/aileron/Aileron-LightItalic.otf', weight: '300', style: 'italic' },
    { path: '../../public/fonts/aileron/Aileron-Regular.otf', weight: '400', style: 'normal' },
    { path: '../../public/fonts/aileron/Aileron-Italic.otf', weight: '400', style: 'italic' },
    { path: '../../public/fonts/aileron/Aileron-SemiBold.otf', weight: '600', style: 'normal' },
    { path: '../../public/fonts/aileron/Aileron-SemiBoldItalic.otf', weight: '600', style: 'italic' },
    { path: '../../public/fonts/aileron/Aileron-Bold.otf', weight: '700', style: 'normal' },
    { path: '../../public/fonts/aileron/Aileron-BoldItalic.otf', weight: '700', style: 'italic' },
    { path: '../../public/fonts/aileron/Aileron-Heavy.otf', weight: '800', style: 'normal' },
    { path: '../../public/fonts/aileron/Aileron-HeavyItalic.otf', weight: '800', style: 'italic' },
    { path: '../../public/fonts/aileron/Aileron-Black.otf', weight: '900', style: 'normal' },
    { path: '../../public/fonts/aileron/Aileron-BlackItalic.otf', weight: '900', style: 'italic' },
  ],
  variable: "--font-aileron",
});

export const metadata: Metadata = {
  title: "Coolest Office",
  description: "Posicionamos marcas de moda com estética e estratégia.",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${aileron.variable} ${montserrat.variable} font-sans`}>
        <NextIntlClientProvider messages={messages}>
          <Header />
            {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
