import { Gem, Phone, MapPin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Gem className="text-primary" size={24} />
              <span className="font-heading text-xl font-bold gold-text-gradient">Varma Jewellers</span>
            </div>
            <p className="font-body text-xs text-secondary-foreground/70 leading-relaxed">
              Crafting timeless jewellery since 2000. Your trusted destination for hallmark-certified gold 
              and diamond jewellery in Nanded, Maharashtra.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold mb-4 text-primary">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "About", "Collection", "Bridal", "Gallery", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="font-body text-xs text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold mb-4 text-primary">Categories</h4>
            <ul className="space-y-2">
              {["Gold Necklaces", "Diamond Rings", "Bridal Sets", "Bangles", "Earrings", "Mangalsutra"].map((cat) => (
                <li key={cat}>
                  <span className="font-body text-xs text-secondary-foreground/70">{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold mb-4 text-primary">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="text-primary" size={14} />
                <a href="tel:9657333301" className="font-body text-xs text-secondary-foreground/70 hover:text-primary transition-colors">
                  +91 9657333301
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="text-primary" size={14} />
                <span className="font-body text-xs text-secondary-foreground/70">Nanded, Maharashtra</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="text-primary" size={14} />
                <span className="font-body text-xs text-secondary-foreground/70">info@varmajewellers.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-12 pt-8 text-center">
          <p className="font-body text-xs text-secondary-foreground/50">
            © {new Date().getFullYear()} Varma Jewellers. All rights reserved. | Nanded, Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
