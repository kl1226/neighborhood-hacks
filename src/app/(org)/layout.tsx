import OrgNavbar from "@/components/OrgNavbar";
import Footer from "@/components/Footer";

export default function OrgLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <OrgNavbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
