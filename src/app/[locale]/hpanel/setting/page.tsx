'use client';

import { usePathname, useRouter } from 'next/navigation';

const LangSwitcher = () => {
  const router = useRouter();
  const pathname = usePathname();

  // يمكنك دعم أي لغات تريد
  const locales = ['en', 'fr', 'ar'];

  const changeLocale = (newLocale: string) => {
    // استبدال الجزء الأول من path بالـ locale الجديد
    const segments = pathname.split('/'); // ['/en', 'hpanel', 'products']
    if (locales.includes(segments[1])) {
      segments[1] = newLocale; // تغيير اللغة
    } else {
      segments.splice(1, 0, newLocale); // إذا لم توجد اللغة في المسار
    }
    const newPath = segments.join('/');
    router.push(newPath);
  };

  return (
    <div className="flex gap-2">
      {locales.map((loc) => (
        <button
          key={loc}
          onClick={() => changeLocale(loc)}
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          {loc.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default LangSwitcher;
