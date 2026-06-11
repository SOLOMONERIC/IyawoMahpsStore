import Link from "next/link";
import { Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "DAEMA'S ESSENCE";
  const storeEmail =
    process.env.NEXT_PUBLIC_STORE_EMAIL || "info@daemasessence.com";
  const storePhone = process.env.NEXT_PUBLIC_STORE_PHONE || "+234 000 000 0000";
  const storeAddress =
    process.env.NEXT_PUBLIC_STORE_ADDRESS || "Lagos, Nigeria";

  return (
    <footer
      className="mt-10"
      style={{
        backgroundColor: "var(--color-bgAlt)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <h3
            className="font-display text-2xl font-light tracking-[0.06em] mb-4 hover:animate-text-glow transition-all duration-300"
            style={{
              color: "var(--color-accent)",
              textShadow: "0 0 20px rgba(255, 215, 0, 0.3)",
            }}
          >
            DAEMA'S ESSENCE
          </h3>
          <p
            className="text-sm leading-relaxed mb-6"
            style={{ color: "var(--color-textSecondary)" }}
          >
            Luxury beauty and fragrance curated for the discerning individual.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center transition-colors"
              style={{
                border: "1px solid var(--color-border)",
                color: "var(--color-textSecondary)",
              }}
            >
              <Instagram size={14} />
            </a>
            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center transition-colors"
              style={{
                border: "1px solid var(--color-border)",
                color: "var(--color-textSecondary)",
              }}
            >
              <Twitter size={14} />
            </a>
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4
            className="text-[11px] uppercase tracking-[0.2em] mb-5"
            style={{ color: "var(--color-accent)" }}
          >
            Shop
          </h4>
          <ul className="space-y-3">
            {[
              { label: "Perfumes", href: "/products?cat=perfume" },
              { label: "Lip Gloss", href: "/products?cat=lipgloss" },
              { label: "Eyewear", href: "/products?cat=glasses" },
              { label: "Cosmetics", href: "/products?cat=cosmetics" },
              { label: "Skincare", href: "/products?cat=skincare" },
              { label: "New Arrivals", href: "/products" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm transition-colors"
                  style={{ color: "var(--color-textSecondary)" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h4
            className="text-[11px] uppercase tracking-[0.2em] mb-5"
            style={{ color: "var(--color-accent)" }}
          >
            Info
          </h4>
          <ul className="space-y-3">
            {[
              { label: "About Us", href: "/#about" },
              { label: "Shipping Policy", href: "/shipping" },
              { label: "Returns", href: "/returns" },
              { label: "FAQ", href: "/faq" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms", href: "/terms" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm transition-colors"
                  style={{ color: "var(--color-textSecondary)" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4
            className="text-[11px] uppercase tracking-[0.2em] mb-5"
            style={{ color: "var(--color-accent)" }}
          >
            Contact
          </h4>
          <ul className="space-y-4">
            <li
              className="flex items-start gap-3 text-sm"
              style={{ color: "var(--color-textSecondary)" }}
            >
              <Mail
                size={14}
                className="mt-0.5 shrink-0"
                style={{ color: "var(--color-accent)" }}
              />
              <a
                href={`mailto:${storeEmail}`}
                className="hover:opacity-80 transition-opacity"
              >
                {storeEmail}
              </a>
            </li>
            <li
              className="flex items-start gap-3 text-sm"
              style={{ color: "var(--color-textSecondary)" }}
            >
              <Phone
                size={14}
                className="mt-0.5 shrink-0"
                style={{ color: "var(--color-accent)" }}
              />
              <a
                href={`tel:${storePhone}`}
                className="hover:opacity-80 transition-opacity"
              >
                {storePhone}
              </a>
            </li>
            <li
              className="flex items-start gap-3 text-sm"
              style={{ color: "var(--color-textSecondary)" }}
            >
              <MapPin
                size={14}
                className="mt-0.5 shrink-0"
                style={{ color: "var(--color-accent)" }}
              />
              <span>{storeAddress}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t px-6 py-5 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4"
        style={{ borderColor: "var(--color-border)" }}
      >
        <p
          className="text-[11px] uppercase tracking-[0.15em]"
          style={{ color: "var(--color-textSecondary)" }}
        >
          © {new Date().getFullYear()} {storeName}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <span
            className="text-[11px] uppercase tracking-[0.1em]"
            style={{ color: "var(--color-textSecondary)" }}
          >
            Secured by
          </span>
          <span
            className="text-[11px] uppercase tracking-[0.15em]"
            style={{ color: "var(--color-accent)" }}
          >
            Paystack
          </span>
          <span style={{ color: "var(--color-border)" }}>·</span>
          <span
            className="text-[11px] uppercase tracking-[0.1em]"
            style={{ color: "var(--color-textSecondary)" }}
          >
            SSL Encrypted
          </span>
        </div>
      </div>
    </footer>
  );
}
