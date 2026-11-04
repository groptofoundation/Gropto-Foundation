import TrustStrip from "./TrustStrip";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingWidgets from "./FloatingWidgets";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TrustStrip />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}

