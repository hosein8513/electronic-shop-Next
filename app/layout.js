import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import SideBar from "@/components/SideBar";
import Footer from "@/components/Footer";
import { getCategories } from "@/services/getProducts";

export default async function RootLayout({ children }) {
  // دسته‌بندی‌ها یک بار اینجا فچ می‌شوند (سرور کامپوننت)
  const categories = await getCategories();

  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body>
        <Providers categories={categories}>
  <Header />
  <div className="flex flex-col lg:flex-row items-stretch min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-slate-950 overflow-x-clip">
    <SideBar />
    <main className="flex-1 min-w-0 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 overflow-x-clip">
      {children}
    </main>
  </div>
  <Footer />
</Providers>
          <script
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`,
      }}
    />
      </body>
    </html>
  );
}