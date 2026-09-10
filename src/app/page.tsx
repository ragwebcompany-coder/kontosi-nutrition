import { About } from "@/components/About";
import { Affiliations } from "@/components/Affiliations";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Footer } from "@/components/Footer";
import { Grain } from "@/components/Grain";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Offices } from "@/components/Offices";
import { Services } from "@/components/Services";
import { offices, practice } from "@/lib/content";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Nutritionist",
  name: practice.name,
  jobTitle: practice.role,
  telephone: `+30${practice.mobile}`,
  email: practice.email,
  areaServed: ["Λάρισα", "Τύρναβος"],
  address: offices.map((office) => ({
    "@type": "PostalAddress",
    streetAddress: office.address,
    addressLocality: office.city,
    addressCountry: "GR",
    telephone: `+30${office.phone}`,
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Grain />
      <Nav />
      <main>
        <Hero />
        <Credentials />
        <About />
        <Services />
        <Offices />
        <Affiliations />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
