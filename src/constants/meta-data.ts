import type { Metadata } from "next";

interface WebsiteMetadataProps {
  title?: string;
  description?: string;
  keywords?: string[];
  author?: string;
  url?: string;
  image?: string;
}

export function generateWebsiteMetadata({
  title = "Invoicely - Professional Invoice Generator",
  description = "Create professional invoices quickly and easily with Invoicely. Manage your business invoicing with our free, easy-to-use invoice generator.",
  keywords = [
    "invoice",
    "generator",
    "billing",
    "business",
    "freelancer",
    "invoice maker",
  ],
  author = "Invoicely Team",
  url = "https://your-domain.com",
  image = "/og-image.jpg",
}: WebsiteMetadataProps = {}): Metadata {
  return {
    title,
    description,
    keywords: keywords.join(", "),
    authors: [{ name: author }],
    creator: author,
    publisher: author,

    // Open Graph
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title,
      description,
      siteName: "Invoicely",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    // Twitter
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@invoicely", // Replace with your Twitter handle
    },

    // Additional meta tags
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    // Verification (add your verification codes)
    verification: {
      google: "your-google-verification-code",
      yandex: "your-yandex-verification-code",
      yahoo: "your-yahoo-verification-code",
    },

    // App specific
    applicationName: "Invoicely",
    category: "Business",
  };
}
