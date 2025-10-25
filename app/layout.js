import ThemeRegistry from '@/components/ThemeRegistry';
import ThemeWrapper from '@/components/ThemeWrapper';
import { CartProvider } from '@/contexts/CartContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'MedShop - Medical & Healthcare eCommerce',
  description: 'Your trusted online medical and healthcare store',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Cairo:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>
          <ThemeWrapper>
            <CartProvider>
              <Header />
              {children}
              <Footer />
            </CartProvider>
          </ThemeWrapper>
        </LanguageProvider>
      </body>
    </html>
  );
}
