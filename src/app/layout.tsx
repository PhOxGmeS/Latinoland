import { ArkShopHeader } from "@/components/ArkShopHeader";
import { Footer } from "@/components/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="flex flex-col min-h-screen">
        <ArkShopHeader 
          searchTerm="" 
          setSearchTerm={() => {}} 
          activeTab="inicio" 
          setActiveTab={() => {}} 
          showSearchBar={true} 
        />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
