import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import LocalBusinessJsonLd from "@/components/site/LocalBusinessJsonLd";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LocalBusinessJsonLd />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
