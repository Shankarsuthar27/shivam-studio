import { useState } from "react";
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <div className="bg-background text-foreground min-h-screen pt-32 pb-24 px-6 md:px-8 select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Get In Touch</span>
          <h1 className="text-4xl md:text-6xl font-serif mt-3 text-foreground tracking-tight">Contact Studio</h1>
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed font-serif font-light">
            Have questions about pricing, dates, or concepts? Drop us a line. We reply to all inquiries within 12 hours.
          </p>
        </div>

        {/* Info & Form Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          
          {/* Info Column */}
          <div className="flex flex-col gap-8 justify-between">
            <div className="flex flex-col gap-6">
              <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Contact Details</span>
              <h2 className="text-3xl font-serif text-foreground leading-none">Let's Create Together</h2>
              
              <div className="flex flex-col gap-6 mt-4">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-card rounded-full flex items-center justify-center shrink-0 border border-border">
                    <MapPin className="w-4.5 h-4.5 text-primary stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-foreground">Studio Address</h4>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed font-serif font-light">
                      104 Fifth Avenue, Suite 1200, New York, NY 10011
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-card rounded-full flex items-center justify-center shrink-0 border border-border">
                    <Phone className="w-4.5 h-4.5 text-primary stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-foreground">Direct Line</h4>
                    <p className="text-xs text-muted-foreground mt-1 font-serif font-light">+1 (212) 555-0199</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-card rounded-full flex items-center justify-center shrink-0 border border-border">
                    <Mail className="w-4.5 h-4.5 text-primary stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-foreground">Official Email</h4>
                    <p className="text-xs text-muted-foreground mt-1 font-serif font-light">hello@shivamstudio.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-card rounded-full flex items-center justify-center shrink-0 border border-border">
                    <Clock className="w-4.5 h-4.5 text-primary stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-foreground">Business Hours</h4>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed font-serif font-light">
                      Mon - Sat: 09:00 AM - 07:00 PM <br />Sunday: By Appointment Only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Whatsapp Card - Restyled to flat white */}
            <a
              href="https://wa.me/12125550199"
              target="_blank"
              rel="noreferrer"
              className="p-6 bg-card border border-border rounded-2xl flex items-center justify-between group hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 bg-background rounded-full flex items-center justify-center shrink-0 border border-border">
                  <MessageSquare className="w-4.5 h-4.5 text-primary stroke-[1.5]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-foreground">Chat on WhatsApp</h4>
                  <p className="text-[10px] text-muted-foreground font-serif font-light mt-0.5">Instant concept consulting with lead stylist.</p>
                </div>
              </div>
              <Send className="w-3.5 h-3.5 text-primary transform group-hover:translate-x-1 transition-transform stroke-[1.5]" />
            </a>
          </div>

          {/* Form Column - Restyled, inputs feel like paper */}
          <div className="bg-card border border-border rounded-2xl p-8 flex flex-col justify-between">
            <h3 className="text-base font-serif font-normal text-foreground mb-6">Send a Message</h3>
            
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <CheckCircle className="w-12 h-12 text-primary mb-4 stroke-[1.5]" />
                  <h4 className="text-base font-serif font-normal text-foreground">Message Received!</h4>
                  <p className="text-xs text-muted-foreground mt-2 max-w-xs font-serif font-light leading-relaxed">
                    Thank you. We have received your query and a studio representative will contact you shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5 font-sans"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold" htmlFor="name">Your Name *</label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="e.g., Emily Carter"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-background border border-border rounded-2xl px-4 py-3 text-xs text-foreground placeholder-neutral-500 focus:outline-none focus:border-primary font-light transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold" htmlFor="email">Your Email *</label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="e.g., emily@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-background border border-border rounded-2xl px-4 py-3 text-xs text-foreground placeholder-neutral-500 focus:outline-none focus:border-primary font-light transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold" htmlFor="subject">Subject</label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="e.g., Wedding Inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-background border border-border rounded-2xl px-4 py-3 text-xs text-foreground placeholder-neutral-500 focus:outline-none focus:border-primary font-light transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold" htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="Write your creative brief or inquiry details..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-background border border-border rounded-2xl px-4 py-3 text-xs text-foreground placeholder-neutral-500 focus:outline-none focus:border-primary font-light transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-primary text-primary-foreground font-semibold rounded-full text-[10px] tracking-widest uppercase hover:bg-accent hover:text-accent-foreground transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    Send Message
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Google Map Section */}
        <div className="w-full h-96 rounded-2xl overflow-hidden border border-border relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.617578278235!2d-73.99370778459392!3d40.74844047932828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sFifth%20Ave%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1627581177651!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(100%)" }}
            allowFullScreen={false}
            loading="lazy"
            title="Studio Map"
          ></iframe>
        </div>

      </div>
    </div>
  );
};
export default Contact;
