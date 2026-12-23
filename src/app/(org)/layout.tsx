import OrgNavbar from "@/components/OrgNavbar";
import Footer from "@/components/Footer";

export default function OrgLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <OrgNavbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
