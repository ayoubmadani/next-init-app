import {useLocale, useTranslations} from 'next-intl';
 
export default function HomePage() {
  const t = useTranslations('HomePage');
  const locale = useLocale();
  return (
    <>
      <h1>{t('title')}</h1>
      <h3 className='text-amber-300'>{locale}</h3>
    </>
  );
}