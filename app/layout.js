import "./globals.css";

export const metadata = {
  title: "Muhammad Yasir | Link Dashboard – All Important Links",
  description: "Central hub for all links by Muhammad Yasir. Access social media, professional profiles, portfolios, and more in one place.",
  keywords: ["Muhammad Yasir", "link dashboard", "social links", "bio link", "developer links", "GitHub", "LinkedIn", "Twitter", "portfolio", "link-in-bio"],
  authors: [{ name: "Muhammad Yasir" }],
  robots: {
    index: true,
    follow: true,
    maxSnippet: -1,
    maxImagePreview: "large",
    maxVideoPreview: -1
  },
  openGraph: {
    type: "website",
    url: "https://yasirawan4831.github.io/futuristic-links-dashboard/",
    title: "Muhammad Yasir | Link Dashboard",
    description: "All important links of Muhammad Yasir – social, professional, and more.",
    images: [
      {
        url: "/icon/avatar.svg",
        width: 512,
        height: 512,
        alt: "Muhammad Yasir Link Dashboard"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    url: "https://yasirawan4831.github.io/futuristic-links-dashboard/",
    title: "Muhammad Yasir | Link Dashboard",
    description: "Central hub for all links by Muhammad Yasir.",
    images: ["/icon/avatar.svg"]
  },
  manifest: "/futuristic-links-dashboard/site.webmanifest",
  favicon: "/futuristic-links-dashboard/icon/avatar.svg",
  metadataBase: new URL("https://yasirawan4831.github.io/futuristic-links-dashboard/")
};

export const viewport = {
  themeColor: "#00f5ff"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Font Awesome */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
