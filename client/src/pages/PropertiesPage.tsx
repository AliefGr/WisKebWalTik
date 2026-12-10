import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import PropertiesSection from "../components/home/PropertiesSection";

export default function PropertiesPage() {
  return (
    <div className="min-h-screen bg-page">
      <Header variant="solid" />
      <main className="pt-6">
        <PropertiesSection />
      </main>
      <Footer />
    </div>
  );
}
