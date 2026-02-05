import type { Metadata } from 'next';
import {
  Inter,
  Playfair_Display,
  Libre_Baskerville,
  Cormorant_Garamond,
  Montserrat,
  Bebas_Neue,
} from 'next/font/google';
import { ThemeProvider } from '@/context/ThemeContext';
import { Header, Footer } from '@/components/layout';
import '@/styles/globals.scss';

// Modern theme fonts
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

// Classic theme fonts
const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-libre-baskerville',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

// Bold theme fonts
const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Taste of Austin Tours | Food Tours & Culinary Adventures',
  description:
    'Discover Austin\'s vibrant food scene with our expert-guided culinary tours. Experience the best local restaurants, food trucks, and hidden gems.',
  keywords: [
    'Austin food tours',
    'culinary tours',
    'Austin restaurants',
    'food experiences',
    'Austin Texas',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${inter.variable}
        ${playfair.variable}
        ${libreBaskerville.variable}
        ${cormorantGaramond.variable}
        ${montserrat.variable}
        ${bebasNeue.variable}
      `}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider defaultTheme="modern">
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
