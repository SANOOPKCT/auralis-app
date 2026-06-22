import Navbar from "@/components/Navbar";
import EnterpriseHero from "@/components/EnterpriseHero";
import TrustStrip from "@/components/TrustStrip";
import ProductGrid from "@/components/ProductGrid";
import ProductDeepDive from "@/components/ProductDeepDive";
import DeveloperAPI from "@/components/DeveloperAPI";
import UseCasesGrid from "@/components/UseCasesGrid";
import Pricing from "@/components/Pricing";
import EnterpriseCompliance from "@/components/EnterpriseCompliance";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Auralis Enterprise - Precision AI Voice Infrastructure",
  description: "Scale your audio production globally with low-latency APIs and uncompromising reliability.",
};

export default function EnterprisePage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-16">
        <EnterpriseHero />
        <TrustStrip />
        <ProductGrid />
        <ProductDeepDive />
        <DeveloperAPI />
        <UseCasesGrid />
        <Pricing />
        <EnterpriseCompliance />
      </main>
      <Footer />
    </>
  );
}
