'use client';

import ThemeRegistry from './ThemeRegistry';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ThemeWrapper({ children }) {
  const { direction, language } = useLanguage();

  return (
    <ThemeRegistry direction={direction} language={language}>
      {children}
    </ThemeRegistry>
  );
}
