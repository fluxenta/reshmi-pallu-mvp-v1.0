import { Facebook, Instagram, Youtube } from "lucide-react";

interface FooterLink {
  label: string;
  href: string;
}

const featureProducts: FooterLink[] = [
  { label: "Best Sellers", href: "/collections/bestsellers" },
  { label: "Arrivals", href: "/collections/new-collection" },
  { label: "Sarees", href: "/collections/all-sarees" },
  { label: "Blouses", href: "/collections/blouse" },
  { label: "Suits", href: "/collections/all-suits" },
  { label: "Indo Western", href: "/collections/ready-to-wear" },
  { label: "Men's", href: "/collections/mens" },
  { label: "Accessories", href: "/collections/accessories" },
  { label: "Jewellery", href: "/collections/jewellery" },
];

const usefulLinks: FooterLink[] = [
  { label: "Our Story", href: "/pages/about-our-store" },
  { label: "Contact Us", href: "/pages/contact-us" },
  { label: "Blog", href: "/blogs/blog" },
  { label: "Wholesale", href: "/pages/wholesale" },
  { label: "Rewards Programme", href: "#" },
];

const accountLinks: FooterLink[] = [
  { label: "My Account", href: "/account/login" },
  { label: "Rewards", href: "#" },
  { label: "Track Order", href: "#" },
  { label: "Return & Exchange", href: "#" },
];

const policyLinks: FooterLink[] = [
  { label: "Shipping", href: "/policies/shipping-policy" },
  { label: "Terms", href: "/policies/terms-of-service" },
  { label: "Return/Replace", href: "/policies/refund-policy" },
  { label: "Refund", href: "/policies/refund-policy" },
  { label: "Privacy", href: "/policies/privacy-policy" },
  { label: "FAQs", href: "/pages/faqs" },
];

const sareesByFabric: FooterLink[] = [
  { label: "Saree", href: "/collections/saree" },
  { label: "Satin", href: "/collections/satin-collection" },
  { label: "Chiffon", href: "/collections/chiffon-collection" },
  { label: "Organza", href: "/collections/organza" },
  { label: "Chikankari", href: "/collections/chikankari" },
  { label: "Net", href: "/collections/net" },
  { label: "Cotton", href: "/collections/cotton" },
  { label: "Banarasi Tissue", href: "/collections/banarasi-tissue" },
];

const sareesByTechnique: FooterLink[] = [
  { label: "Embroidery", href: "/collections/embroidered-sarees" },
  { label: "Prints", href: "/collections/prints" },
  { label: "Sequins", href: "/collections/sequin-sarees" },
  { label: "Saree with Blouse Fabric", href: "/collections/saree-with-blouse" },
  { label: "Pre-Draped", href: "/collections/pre-draped" },
];

const quickShop: FooterLink[] = [
  { label: "Saree", href: "/collections/saree" },
  { label: "Blouses", href: "/collections/blouse" },
  { label: "Ready to wear", href: "/collections/ready-to-wear" },
  { label: "Suits", href: "/collections/suits" },
  { label: "Men's", href: "/collections/all-men" },
  { label: "Jewellery", href: "/collections/jewellery" },
  { label: "Accessories", href: "/collections/accessories" },
];

function FooterLinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h4
        className="uppercase font-bold"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "11px",
          letterSpacing: "0.44px",
          color: "#3B2A4A",
        }}
      >
        {title}
      </h4>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="no-underline transition-opacity duration-300 hover:opacity-70"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "11px",
                color: "#2D2D2D",
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Main footer */}
      <div style={{ backgroundColor: "#FAF0E6", padding: "48px 0" }}>
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          {/* Top section - 4 columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <FooterLinkColumn title="Feature Products" links={featureProducts} />
            <FooterLinkColumn title="Useful Links" links={usefulLinks} />
            <FooterLinkColumn title="My Account" links={accountLinks} />
            <FooterLinkColumn title="Policies" links={policyLinks} />
          </div>

          {/* Brand info */}
          <div className="mb-10">
            <h4
              className="uppercase font-bold mb-2"
              style={{ fontSize: "11px", letterSpacing: "0.44px", color: "#3B2A4A" }}
            >
              A Reshmi Pallu Brand
            </h4>
            <p style={{ fontSize: "11px", color: "#2D2D2D", lineHeight: "1.8" }}>
              Reshmi Pallu Retail Private Limited<br />
              Country Of Origin: India<br />
              Address: Second Floor, D-194, Okhla Industrial Area Phase 1, New Delhi - 110020
            </p>
          </div>

          {/* Download App + Safe Payments + Follow Us row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {/* Download App */}
            <div>
              <h4
                className="uppercase font-bold mb-3"
                style={{ fontSize: "11px", letterSpacing: "0.44px", color: "#3B2A4A" }}
              >
                Download Our App
              </h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="inline-block rounded-lg overflow-hidden border border-[#2D2D2D]/20"
                  style={{ width: "120px", height: "40px", backgroundColor: "#2D2D2D" }}
                >
                  <div className="flex items-center justify-center h-full">
                    <span style={{ color: "#FAF0E6", fontSize: "10px" }}>App Store</span>
                  </div>
                </a>
                <a
                  href="#"
                  className="inline-block rounded-lg overflow-hidden border border-[#2D2D2D]/20"
                  style={{ width: "120px", height: "40px", backgroundColor: "#2D2D2D" }}
                >
                  <div className="flex items-center justify-center h-full">
                    <span style={{ color: "#FAF0E6", fontSize: "10px" }}>Google Play</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Safe Payments */}
            <div>
              <h4
                className="uppercase font-bold mb-3"
                style={{ fontSize: "11px", letterSpacing: "0.44px", color: "#3B2A4A" }}
              >
                Safe and Secure Payments
              </h4>
              <div className="flex items-center gap-2 flex-wrap" style={{ fontSize: "10px", color: "#2D2D2D" }}>
                {["Visa", "Mastercard", "UPI", "RuPay", "Net Banking", "COD"].map((method) => (
                  <span
                    key={method}
                    className="border border-[#2D2D2D]/20 rounded px-2 py-1"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>

            {/* Follow Us */}
            <div>
              <h4
                className="uppercase font-bold mb-3"
                style={{ fontSize: "11px", letterSpacing: "0.44px", color: "#3B2A4A" }}
              >
                Follow Us
              </h4>
              <div className="flex items-center gap-4">
                {[
                  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
                  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
                  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="transition-opacity duration-300 hover:opacity-70"
                    style={{ color: "#3B2A4A" }}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom link sections */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-[#2D2D2D]/10">
            <FooterLinkColumn title="Sarees by Fabric" links={sareesByFabric} />
            <FooterLinkColumn title="Sarees by Techniques" links={sareesByTechnique} />
            <FooterLinkColumn title="Quick Shop" links={quickShop} />
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div
        className="border-t border-[#2D2D2D]/10"
        style={{ backgroundColor: "#FAF0E6", padding: "16px 0" }}
      >
        <p className="text-center" style={{ fontSize: "11px", color: "#2D2D2D" }}>
          &copy;2025 Reshmi Pallu Retail Private Limited. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
