import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const links = [
    { label: 'About Us', href: '/about' },
    { label: 'Courses', href: '/courses' },
    { label: 'Results', href: '/results' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-heading text-2xl font-bold gold-gradient-text mb-4">ELITE ACADEMY</h3>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              Where excellence meets discipline. Shaping futures, building champions since 2005.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {links.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={e => { e.preventDefault(); navigate(link.href); window.scrollTo(0, 0); }}
                    className="text-muted-foreground hover:text-primary transition-colors font-body text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold text-foreground mb-4">Contact</h4>
            <div className="space-y-2 text-muted-foreground font-body text-sm">
              <p>📍 123 Academic Avenue, Knowledge City</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ info@eliteacademy.in</p>
            </div>
          </div>
        </div>

        <div className="gold-line mt-12 mb-6" />

        <div className="text-center text-muted-foreground font-body text-xs">
          © {year} Elite Academy. All rights reserved. Built with excellence.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
