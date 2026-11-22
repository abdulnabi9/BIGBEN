export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "BIGBEN Designs Limited",
    legalName: "BIGBEN Designs Limited",
    url: "https://bigbendesigns.co.uk",
    logo: "https://bigbendesigns.co.uk/branding/logo.png",
    email: "hello@bigbendesigns.co.uk",
    foundingDate: "2021-12-13",
    description:
      "Premium UK digital creative agency specializing in custom websites, web applications, AI video production, digital print-ready design, and executive CV makeovers.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Flat 50, New Bell House, 4 Earl Haig Close",
      addressLocality: "Hounslow",
      addressRegion: "London",
      postalCode: "TW4 7BZ",
      addressCountry: "GB",
    },
    identifier: {
      "@type": "PropertyValue",
      name: "Companies House Registration Number",
      value: "13798421",
    },
    knowsAbout: [
      "Web Development",
      "Next.js Engineering",
      "AI Video Production",
      "QR Digital Menus",
      "Graphic Design",
      "Print-Ready Artwork",
      "Search Engine Optimisation",
      "ATS CV Design",
    ],
    priceRange: "££",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbsJsonLd({
  items,
}: {
  items: { name: string; item: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

