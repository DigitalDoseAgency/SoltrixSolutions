import Header from "@/components/client/Header";
import Footer from "@/components/client/Footer";

export default function ClientLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer />
    </div>
  );
}
