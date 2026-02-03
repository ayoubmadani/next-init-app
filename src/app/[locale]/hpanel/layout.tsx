import { FaStore } from "react-icons/fa6";
import CustomNav from "./_componanet/nav";
import { useLocale } from "next-intl";

const SIDEBAR_WIDTH = 260; // in px
const HEADER_HEIGHT = 75;  // in px

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = useLocale();
  const isRTL = locale === 'ar';

  return (
    <div className="relative">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 h-screen bg-slate-700 ${isRTL ? 'right-0' : 'left-0'}`}
        style={{ width: SIDEBAR_WIDTH }}
      >
        <h2
          className="flex items-center justify-center text-2xl text-white border-b-2 border-b-amber-50"
          style={{ height: HEADER_HEIGHT }}
        >
          <span className="text-cyan-300 font-bold">MD</span>
          <span>store</span>
        </h2>
        <CustomNav/>
      </aside>

      {/* Main content */}
      <div
        className="bg-gray-50 min-h-screen"
        style={{
          marginLeft: isRTL ? 0 : SIDEBAR_WIDTH,
          marginRight: isRTL ? SIDEBAR_WIDTH : 0,
          paddingTop: HEADER_HEIGHT,
        }}
      >
        {/* Fixed header */}
        <div
          className="fixed top-0 bg-white shadow-md flex items-center justify-between px-5"
          dir={isRTL ? 'rtl' : 'ltr'}
          style={{
            height: HEADER_HEIGHT,
            width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
            right: isRTL ? SIDEBAR_WIDTH : 0,
            left: isRTL ? 0 : SIDEBAR_WIDTH,
          }}
        >
          <div>Name store</div>
          <div>300</div>
          <div>Ayoub Madani</div>
        </div>

        {/* Page content */}
        <div className="mt-5" dir={isRTL ? 'rtl' : 'ltr'}> {children}</div>
      </div>
    </div>
  );
}
