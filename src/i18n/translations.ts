export type Direction = 'ltr' | 'rtl';
export type Language = 'en' | 'ar';

export const translations = {
  en: {
    appName: 'JSONPlace Explorer',
    users: 'Users',
    posts: 'Posts',
    toggleToArabic: 'العربية',
    toggleLabel: 'Switch language and direction',
    loadingUsers: 'Loading users…',
    loadingPosts: 'Loading posts…',
    emptyUsers: 'No users found.',
    emptyPosts: 'No posts found.',
    errorTitle: 'Something went wrong',
    retry: 'Try again',
    userCount: (n: number) => `${n} ${n === 1 ? 'user' : 'users'}`,
    postCount: (n: number) => `${n} ${n === 1 ? 'post' : 'posts'}`,
    email: 'Email',
    phone: 'Phone',
    website: 'Website',
    company: 'Company',
    city: 'City',
    byUser: 'By',
    readMore: 'Read more',
    readLess: 'Show less',
    skipToContent: 'Skip to main content',
  },
  ar: {
    appName: 'مستكشف JSONPlace',
    users: 'المستخدمون',
    posts: 'المنشورات',
    toggleToArabic: 'English',
    toggleLabel: 'تغيير اللغة واتجاه الصفحة',
    loadingUsers: 'جارٍ تحميل المستخدمين…',
    loadingPosts: 'جارٍ تحميل المنشورات…',
    emptyUsers: 'لم يتم العثور على مستخدمين.',
    emptyPosts: 'لم يتم العثور على منشورات.',
    errorTitle: 'حدث خطأ ما',
    retry: 'إعادة المحاولة',
    userCount: (n: number) => `${n} ${n === 1 ? 'مستخدم' : 'مستخدمين'}`,
    postCount: (n: number) => `${n} ${n === 1 ? 'منشور' : 'منشورات'}`,
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    website: 'الموقع الإلكتروني',
    company: 'الشركة',
    city: 'المدينة',
    byUser: 'بقلم',
    readMore: 'اقرأ المزيد',
    readLess: 'إظهار أقل',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
  },
};

export type TranslationKey = keyof typeof translations.en;
export type Translations = typeof translations.en;

export const languageDirection: Record<Language, Direction> = {
  en: 'ltr',
  ar: 'rtl',
};
