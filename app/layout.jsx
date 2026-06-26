import "./globals.css";

export const metadata = {
  title: "La Tikka Hamilton | Indian Restaurant + Bar & Grill",
  description:
    "La Tikka Hamilton at 339 York Blvd serves Indian fusion, sizzlers, chaat, tandoori dishes, happy hour, late-night dining, takeout, reservations, and catering.",
  metadataBase: new URL("https://www.latikka.ca"),
  openGraph: {
    title: "La Tikka Hamilton | Indian Restaurant + Bar & Grill",
    description:
      "Bold Indian fusion in Hamilton, Ontario. Order online, view the Hamilton menu, reserve by phone, or visit 339 York Blvd.",
    images: ["/og-cover.jpg"],
    type: "website",
    locale: "en_CA"
  },
  icons: {
    icon: "https://www.latikka.ca/logo_banner.PNG"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
