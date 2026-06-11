import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import GrainOverlay from "@/components/GrainOverlay";
import ThemeWrapper from "@/components/ThemeWrapper";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata = {
  title: "DAEMA'S ESSENCE — Luxury Cosmetics & Fragrance",
  description:
    "Discover premium perfumes, lip gloss, eyewear and cosmetics. Elevate your beauty ritual with DAEMA'S ESSENCE.",
  keywords: "perfume, lipgloss, cosmetics, eyewear, beauty, luxury, Nigeria",
  openGraph: {
    title: "DAEMA'S ESSENCE",
    description: "Premium beauty, delivered to your door.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="grain">
        <ThemeWrapper>
          <GrainOverlay />
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeWrapper>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#1A1A1A",
              color: "#FAF6F0",
              border: "1px solid rgba(201,169,110,0.3)",
              fontFamily: "var(--font-dm-sans)",
              fontSize: "13px",
              borderRadius: "2px",
            },
            success: {
              iconTheme: { primary: "#C9A96E", secondary: "#080808" },
            },
          }}
        />
      </body>
    </html>
  );
}
