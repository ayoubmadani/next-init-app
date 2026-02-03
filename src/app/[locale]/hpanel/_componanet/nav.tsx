'use client';

import Link from 'next/link';
import { FaHome, FaShoppingCart } from 'react-icons/fa';
import { FaProductHunt, FaStore, FaWallet } from 'react-icons/fa6';
import { IoMdSettings } from 'react-icons/io';
import { TbCategoryPlus } from 'react-icons/tb';
import { useLocale } from 'next-intl';

const CustomNav = () => {
    const locale = useLocale(); // 'en', 'fr', 'ar', etc.

    // Navigation data
    const dataNav = [
        { names: { ar: "الرئيسية", fr: "Accueil", en: "Home" }, path: '/hpanel', icon: <FaHome /> },
        { names: { ar: "المتاجر", fr: "Magasins", en: "Stores" }, path: '/hpanel/stores', icon: <FaStore /> },
        { names: { ar: "التصنيفات", fr: "Catégories", en: "Categories" }, path: '/hpanel/categoris', icon: <TbCategoryPlus /> },
        { names: { ar: "المنتجات", fr: "Produits", en: "Products" }, path: '/hpanel/products', icon: <FaProductHunt /> },
        { names: { ar: "الطلبات", fr: "Commandes", en: "Orders" }, path: '/hpanel/orders', icon: <FaShoppingCart /> },
        { names: { ar: "الإعدادات", fr: "Paramètres", en: "Settings" }, path: '/hpanel/setting', icon: <IoMdSettings /> },
        { names: { ar: "المحفظة", fr: "Portefeuille", en: "Wallet" }, path: '/hpanel/wallet', icon: <FaWallet /> },
    ];

    return (
        <div className='mt-7.5' dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            {dataNav.map((item, index) => (
                <Link
                    dir={locale === 'ar' ? 'rtl' : 'ltr'}
                    key={index}
                    href={item.path}
                    className='flex capitalize items-center gap-2.5 text-white py-1.5 hover:bg-white/10 rounded'
                    style={{
                        paddingLeft: locale === 'ar' ? 0 : 14, // ✅ number = px
                        paddingRight: locale === 'ar' ? 14 : 0, // ✅ number = px
                    }}
                >
                    <span className='text-2xl'>{item.icon}</span>
                    <span className='font-bold'>{item.names[locale as keyof typeof item.names] || item.names.en}</span>
                </Link>
            ))}
        </div>
    );
};

export default CustomNav;
