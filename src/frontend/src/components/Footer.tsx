import { SiBehance, SiInstagram, SiLinkedin } from "react-icons/si";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const caffeineLinkHref = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="border-t border-border bg-card/60 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <p className="font-display font-bold text-xl text-foreground mb-2">
              PRAJWAL
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Creating clean, modern, and high-impact designs for brands and
              creators.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">
              Navigation
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">
              Connect
            </p>
            <div className="flex gap-3 mb-4">
              <a
                href="https://wa.me/919136755366"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-200"
                aria-label="WhatsApp"
                data-ocid="footer.link"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://behance.net"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-200"
                aria-label="Behance"
                data-ocid="footer.link"
              >
                <SiBehance className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-200"
                aria-label="LinkedIn"
                data-ocid="footer.link"
              >
                <SiLinkedin className="w-4 h-4" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              prajwalmadivala6@gmail.com
            </p>
            <p className="text-sm text-muted-foreground">+91 91367 55366</p>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>&copy; {year} Prajwal Madivala. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={caffeineLinkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
