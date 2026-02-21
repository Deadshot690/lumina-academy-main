import { useState } from 'react';
import SectionHeading from '@/components/SectionHeading';
import Footer from '@/components/Footer';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your enquiry! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <main>
      <section className="pt-32 pb-8 text-center px-4">
        <SectionHeading title="Contact Us" subtitle="Get in touch — we're here to help you succeed" />
      </section>

      <section className="section-padding">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="glass-card rounded-xl p-8">
            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-muted-foreground font-body text-sm mb-1">Full Name</label>
                <input
                  type="text" required
                  value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-secondary text-foreground border border-border font-body text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-muted-foreground font-body text-sm mb-1">Email</label>
                <input
                  type="email" required
                  value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-secondary text-foreground border border-border font-body text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-muted-foreground font-body text-sm mb-1">Phone</label>
                <input
                  type="tel"
                  value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-secondary text-foreground border border-border font-body text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-muted-foreground font-body text-sm mb-1">Message</label>
                <textarea
                  rows={4} required
                  value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-secondary text-foreground border border-border font-body text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>
              <button type="submit" className="w-full py-3 bg-primary text-primary-foreground font-body font-semibold rounded-lg gold-glow hover:scale-[1.02] transition-transform">
                Send Enquiry →
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div className="glass-card rounded-xl p-8">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <span className="text-2xl">📍</span>
                  <div>
                    <h4 className="font-body font-semibold text-foreground">Address</h4>
                    <p className="text-muted-foreground font-body text-sm">123 Academic Avenue, Knowledge City, Maharashtra 411001</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">📞</span>
                  <div>
                    <h4 className="font-body font-semibold text-foreground">Phone</h4>
                    <p className="text-muted-foreground font-body text-sm">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">✉️</span>
                  <div>
                    <h4 className="font-body font-semibold text-foreground">Email</h4>
                    <p className="text-muted-foreground font-body text-sm">info@eliteacademy.in</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">⏰</span>
                  <div>
                    <h4 className="font-body font-semibold text-foreground">Hours</h4>
                    <p className="text-muted-foreground font-body text-sm">Mon–Sat: 7:00 AM – 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="glass-card rounded-xl overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.204!2d73.8567!3d18.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzEzLjQiTiA3M8KwNTEnMjQuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="Location"
              />
            </div>

            {/* Social */}
            <div className="flex gap-4 justify-center">
              {['Facebook', 'Instagram', 'YouTube', 'Twitter'].map(platform => (
                <a key={platform} href="#" className="px-4 py-2 glass-card rounded-lg text-muted-foreground hover:text-primary hover:gold-border transition-all duration-300 font-body text-sm">
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Float */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition-transform animate-gold-pulse"
        aria-label="WhatsApp"
      >
        💬
      </a>

      <Footer />
    </main>
  );
};

export default Contact;
