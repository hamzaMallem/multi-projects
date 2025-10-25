'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const translations = {
  en: {
    // Header
    home: 'Home',
    aboutUs: 'About Us',
    shop: 'Shop',
    pages: 'Pages',
    blog: 'Blog',
    contact: 'Contact',
    cart: 'Cart',
    checkout: 'Checkout',
    account: 'Account',
    products: 'Products',
    productGridView: 'Product Grid View',
    productListView: 'Product List View',
    shoppingCart: 'Shopping Cart',
    myAccount: 'My Account',
    testimonials: 'Testimonials',
    faq: 'FAQ',
    blogDetails: 'Blog Details',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    searchProducts: 'Search Products',
    searchPlaceholder: 'Search for medical supplies, equipment...',
    search: 'Search',

    // Hero Section
    newCollection: '✨ New Collection 2024',
    heroTitle: 'Your Health, Our Priority',
    heroSubtitle: 'Discover premium medical supplies and wellness products with confidence',
    shopNow: 'Shop Now',
    learnMore: 'Learn More',
    happyCustomers: 'Happy Customers',
    averageRating: 'Average Rating',
    support: 'Support',

    // Features
    freeShipping: 'Free Shipping',
    freeShippingDesc: 'On orders over $50',
    securePayment: 'Secure Payment',
    securePaymentDesc: '100% protected',
    easyReturns: 'Easy Returns',
    easyReturnsDesc: '30-day guarantee',
    support24: '24/7 Support',
    support24Desc: 'Always here for you',

    // Products
    trendingNow: 'Trending Now',
    featuredProducts: 'Featured Products',
    featuredProductsDesc: 'Discover our best-selling medical supplies and equipment',
    addToCart: 'Add to Cart',
    viewAllProducts: 'View All Products',
    sale: 'Sale',
    new: 'New',
    hot: 'HOT',
    reviews: 'reviews',

    // CTA
    ctaTitle: 'Get 20% Off Your First Order',
    ctaSubtitle: 'Subscribe to our newsletter and receive exclusive offers and health tips',
    qualityAssured: 'Quality Assured',
    secureShopping: 'Secure Shopping',
    fastDelivery: 'Fast Delivery',

    // Footer
    aboutCompany: 'About Company',
    aboutDesc: 'We are dedicated to providing high-quality medical supplies and healthcare products to improve your well-being.',
    quickLinks: 'Quick Links',
    customerService: 'Customer Service',
    privacyPolicy: 'Privacy Policy',
    termsConditions: 'Terms & Conditions',
    returnPolicy: 'Return Policy',
    shipping: 'Shipping',
    newsletter: 'Newsletter',
    newsletterDesc: 'Subscribe to get special offers and updates',
    emailPlaceholder: 'Your email address',
    subscribe: 'Subscribe',
    allRightsReserved: 'All rights reserved',

    // Notifications
    addedToCart: 'added to cart!',
    addedToWishlist: 'added to wishlist!',
    removedFromWishlist: 'removed from wishlist',
  },
  ar: {
    // Header
    home: 'الرئيسية',
    aboutUs: 'من نحن',
    shop: 'المتجر',
    pages: 'الصفحات',
    blog: 'المدونة',
    contact: 'اتصل بنا',
    cart: 'السلة',
    checkout: 'الدفع',
    account: 'حسابي',
    products: 'المنتجات',
    productGridView: 'عرض شبكي للمنتجات',
    productListView: 'عرض قائمة المنتجات',
    shoppingCart: 'سلة التسوق',
    myAccount: 'حسابي',
    testimonials: 'آراء العملاء',
    faq: 'الأسئلة الشائعة',
    blogDetails: 'تفاصيل المقال',
    darkMode: 'الوضع الداكن',
    lightMode: 'الوضع الفاتح',
    searchProducts: 'البحث عن المنتجات',
    searchPlaceholder: 'ابحث عن المستلزمات الطبية والمعدات...',
    search: 'بحث',

    // Hero Section
    newCollection: '✨ مجموعة جديدة 2024',
    heroTitle: 'صحتك، أولويتنا',
    heroSubtitle: 'اكتشف المستلزمات الطبية المميزة ومنتجات العافية بثقة',
    shopNow: 'تسوق الآن',
    learnMore: 'اعرف المزيد',
    happyCustomers: 'عميل سعيد',
    averageRating: 'التقييم',
    support: 'الدعم',

    // Features
    freeShipping: 'شحن مجاني',
    freeShippingDesc: 'للطلبات أكثر من 50$',
    securePayment: 'دفع آمن',
    securePaymentDesc: 'حماية 100%',
    easyReturns: 'إرجاع سهل',
    easyReturnsDesc: 'ضمان 30 يوم',
    support24: 'دعم 24/7',
    support24Desc: 'دائماً في خدمتك',

    // Products
    trendingNow: 'رائج الآن',
    featuredProducts: 'المنتجات المميزة',
    featuredProductsDesc: 'اكتشف أكثر المستلزمات الطبية والمعدات مبيعاً',
    addToCart: 'أضف للسلة',
    viewAllProducts: 'عرض جميع المنتجات',
    sale: 'تخفيض',
    new: 'جديد',
    hot: 'ساخن',
    reviews: 'تقييم',

    // CTA
    ctaTitle: 'احصل على خصم 20% على طلبك الأول',
    ctaSubtitle: 'اشترك في نشرتنا البريدية واحصل على عروض حصرية ونصائح صحية',
    qualityAssured: 'جودة مضمونة',
    secureShopping: 'تسوق آمن',
    fastDelivery: 'توصيل سريع',

    // Footer
    aboutCompany: 'عن الشركة',
    aboutDesc: 'نحن ملتزمون بتوفير مستلزمات طبية عالية الجودة ومنتجات رعاية صحية لتحسين صحتك.',
    quickLinks: 'روابط سريعة',
    customerService: 'خدمة العملاء',
    privacyPolicy: 'سياسة الخصوصية',
    termsConditions: 'الشروط والأحكام',
    returnPolicy: 'سياسة الإرجاع',
    shipping: 'الشحن',
    newsletter: 'النشرة البريدية',
    newsletterDesc: 'اشترك للحصول على عروض خاصة وتحديثات',
    emailPlaceholder: 'بريدك الإلكتروني',
    subscribe: 'اشترك',
    allRightsReserved: 'جميع الحقوق محفوظة',

    // Notifications
    addedToCart: 'تمت الإضافة إلى السلة!',
    addedToWishlist: 'تمت الإضافة إلى المفضلة!',
    removedFromWishlist: 'تمت الإزالة من المفضلة',
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');
  const [direction, setDirection] = useState('ltr');

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
      setLanguage(savedLanguage);
      setDirection(savedLanguage === 'ar' ? 'rtl' : 'ltr');
    }
  }, []);

  // Update direction and save to localStorage when language changes
  useEffect(() => {
    const newDirection = language === 'ar' ? 'rtl' : 'ltr';
    setDirection(newDirection);
    document.documentElement.dir = newDirection;
    document.documentElement.lang = language;
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        direction,
        toggleLanguage,
        t,
        isArabic: language === 'ar',
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
