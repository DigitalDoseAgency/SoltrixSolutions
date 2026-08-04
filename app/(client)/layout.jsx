import Header from "@/components/client/Header";
import Footer from "@/components/client/Footer";
import ScrollToTop from "@/components/client/ScrollToTop";
import DemoButton from "@/components/client/DemoButton";

export default function ClientLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer />
      <DemoButton />
      <ScrollToTop />
    </div>
  );
}

