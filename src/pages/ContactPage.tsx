import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import { useSEO } from "@/hooks/useSEO";
import { FadeIn } from "@/components/animations/FadeIn";
import heroContact from "@/assets/hero-contact.jpg";
import visitingCard from "@/assets/VisitingCard.jpeg";
import { Phone, Mail, MapPin, Send, Facebook, Instagram, Share2, Linkedin, ExternalLink } from "lucide-react";
import { GoogleBusinessIcon, GMB_PROFILE_URL } from "@/components/icons/GoogleBusinessIcon";

const ContactPage = () => {
  useSEO({
    title: "Contact Care Home Rehabilitation Centre in Garia, Kolkata | 24x7 Admission",
    description: "Contact Care Home Rehabilitation Centre near Garia Station & Dhalai Bridge, Kolkata. Located at Panchpota, Gomkol Bus Stop. Call 7980611010 or email carehomekol@gmail.com.",
    keywords: "Care Home in Garia, Rehabilitation Centre in Garia, Care Home near Garia Station, Rehab Centre near Panchpota, Rehabilitation Centre near Dhalai Bridge, Care Home near Gomkol Bus Stop, Patient Care Centre Garia Station Road, Rehabilitation Centre South 24 Parganas",
    canonical: "https://www.carehomekolkata.in/contact",
  });
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello CARE HOME,\n\nName: ${form.name}\nPhone: ${form.phone}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/917980611010?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      <HeroSection
        image={heroContact}
        title="Contact Care Home Rehabilitation Centre in Garia, Kolkata"
        subtitle="24x7 Admission & Support — Near Garia Station, Panchpota Dhalai Bridge"
      />

      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto">
            {/* Contact Info */}
            <FadeIn direction="right">
              <h2 className="text-3xl font-heading font-bold mb-8">
                Get in Touch
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-healthcare-light-blue flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      CARE HOME
                      <br />
                      Panchpota Dhalai Bridge
                      <br />
                      Gomkol Stopage, Garia Station Road
                      <br />
                      Kolkata, South 24 Parganas
                      <br />
                      West Bengal – 700152
                    </p>
                    <a
                      href={GMB_PROFILE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2.5 text-sm font-semibold text-primary hover:underline"
                    >
                      <GoogleBusinessIcon className="w-4 h-4 flex-shrink-0" />
                      <span>View Google Business Profile &amp; Directions</span>
                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-healthcare-light-blue flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <div>
                      <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Mobile</h3>
                      <a
                        href="tel:7980611010"
                        className="text-primary hover:underline font-medium text-base"
                      >
                        7980611010
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-4 pt-1">
                      <div>
                        <h4 className="font-semibold text-xs text-muted-foreground">Phone-1</h4>
                        <a
                          href="tel:6289424181"
                          className="text-primary hover:underline text-sm"
                        >
                          6289424181
                        </a>
                      </div>
                      <div>
                        <h4 className="font-semibold text-xs text-muted-foreground">Phone-2</h4>
                        <a
                          href="tel:9073012566"
                          className="text-primary hover:underline text-sm"
                        >
                          9073012566
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-healthcare-light-blue flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a
                      href="mailto:carehomekol@gmail.com"
                      className="text-primary hover:underline block font-medium"
                    >
                      carehomekol@gmail.com
                    </a>
                    <a
                      href="mailto:saibalsanyal2@gmail.com"
                      className="text-primary hover:underline block text-sm mt-1"
                    >
                      saibalsanyal2@gmail.com
                    </a>
                  </div>
                </div>

                {/* Social & Business Profiles */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-healthcare-light-blue flex items-center justify-center flex-shrink-0">
                    <Share2 className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Social &amp; Business Profiles</h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      Follow our official pages &amp; view our Google Business Profile for updates, reviews &amp; directions
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href="https://www.facebook.com/profile.php?id=61595861372524"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Care Home Facebook Page"
                        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#1877F2]/10 hover:bg-[#1877F2] text-[#1877F2] hover:text-white border border-[#1877F2]/20 font-medium text-sm transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95"
                      >
                        <Facebook className="w-4 h-4 flex-shrink-0" />
                        <span>Facebook</span>
                      </a>
                      <a
                        href="https://www.instagram.com/carehome9672026/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Care Home Instagram Page (@carehome9672026)"
                        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-pink-500/10 hover:bg-gradient-to-r hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] text-pink-600 hover:text-white border border-pink-500/20 font-medium text-sm transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95"
                      >
                        <Instagram className="w-4 h-4 flex-shrink-0" />
                        <span>Instagram</span>
                      </a>
                      <a
                        href="https://www.linkedin.com/in/care-home-rehabilitation-centre-6619b3453/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Care Home LinkedIn Page"
                        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500 text-blue-600 hover:text-white border border-blue-500/20 font-medium text-sm transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95"
                      >
                        <Linkedin className="w-4 h-4 flex-shrink-0" />
                        <span>LinkedIn</span>
                      </a>
                      <a
                        href={GMB_PROFILE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Care Home Google Business Profile"
                        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#4285F4]/10 hover:bg-[#4285F4] text-[#4285F4] hover:text-white border border-[#4285F4]/20 font-medium text-sm transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95"
                      >
                        <GoogleBusinessIcon className="w-4 h-4 flex-shrink-0" />
                        <span>Google Profile</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visiting Card */}
              <div className="mt-10 rounded-2xl overflow-hidden shadow-xl border-4 border-background">
                <img
                  src={visitingCard}
                  alt="Care Home Visiting Card"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn direction="left">
              <h2 className="text-3xl font-heading font-bold mb-8">
                Send a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Your phone number"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  <Send className="w-5 h-5" />
                  Send via WhatsApp
                </button>
              </form>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Map & Google Business Profile */}
      <section className="py-16 bg-section-alt">
        <div className="container mx-auto px-4">
          <FadeIn direction="up" className="max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-heading font-bold">
                  Find Us on Google Maps
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  Panchpota Dhalai Bridge, Gomkol Stopage, Garia Station Road, Kolkata – 700152
                </p>
              </div>
              <a
                href={GMB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity shadow-md flex-shrink-0"
              >
                <GoogleBusinessIcon className="w-4 h-4 flex-shrink-0" />
                <span>Open Google Business Profile</span>
                <ExternalLink className="w-4 h-4 flex-shrink-0" />
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3144.505913240154!2d88.41276289999999!3d22.466890100000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0271961a8027f9%3A0x9fd2ffb15dcbbc6b!2sCare%20Home%20Kolkata!5e1!3m2!1sen!2sin!4v1772781112705!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="CARE HOME Location"
            />
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
