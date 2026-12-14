import Services from "@/components/home/Services";
import Work from "@/components/home/Work";
import Pricing from "@/components/home/Pricing";

export default function LocalShowcase({ pricingHeading, pricing = true }: { pricingHeading?: string; pricing?: boolean }) {
  return (
    <>
      <Services />
      <Work />
      {pricing ? <Pricing heading={pricingHeading} /> : null}
    </>
  );
}
