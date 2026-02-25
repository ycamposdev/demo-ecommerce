// src/app/(tienda)/layout.js
import Sidebar from "@/components/layout/sidebar";
import Footer from "@/components/layout/footer";

export default function TiendaLayout({ children }) {
  return (
    <>
      <Sidebar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
