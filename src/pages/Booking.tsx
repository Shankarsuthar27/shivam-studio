import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Calendar as CalendarIcon, Sparkles, CheckCircle2, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const eventTypes = [
  "Wedding Shoot",
  "Pre Wedding",
  "Baby Shoot",
  "Birthday",
  "Product Photography",
  "Fashion Photography",
  "Studio Portrait",
  "Drone Photography",
  "Corporate Shoot",
  "Event Photography"
];

const availableTimeSlots = [
  "09:00 AM",
  "11:30 AM",
  "02:00 PM",
  "04:30 PM"
];

export const Booking = () => {
  const routerLocation = useLocation();
  
  // Try to grab pre-selected values from Services or Pricing navigation state
  const presetService = routerLocation.state?.selectedService || "";
  const presetPackage = routerLocation.state?.selectedPackage || "";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: presetService || "Studio Portrait",
    date: "",
    timeSlot: "",
    budget: "",
    location: "",
    notes: ""
  });

  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.date || !formData.timeSlot) {
      alert("Please fill out all required fields.");
      return;
    }
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowModal(true);
    }, 1500);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setFormData({
      name: "",
      phone: "",
      email: "",
      eventType: "Studio Portrait",
      date: "",
      timeSlot: "",
      budget: "",
      location: "",
      notes: ""
    });
  };

  return (
    <div className="bg-background text-foreground min-h-screen pt-32 pb-24 px-6 md:px-8 select-none">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-primary" /> Reserve a Slot
          </span>
          <h1 className="text-4xl md:text-6xl font-serif mt-3 text-foreground tracking-tight">Book Your Shoot</h1>
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed font-serif font-light">
            Fill out the form below to register your slot. Our styling manager will contact you to coordinate conceptual boards.
          </p>
        </div>

        {/* Booking Form Layout - Paper-like fields */}
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
          
          {presetPackage && (
            <div className="mb-8 p-4 bg-background border border-border rounded-xl flex items-center justify-between font-sans">
              <span className="text-xs text-muted-foreground">Selected Package:</span>
              <strong className="text-xs text-primary tracking-widest uppercase">{presetPackage} Tier</strong>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-sans">
            
            {/* Row 1: Personal Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Sarah Parker"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-background border border-border rounded-2xl px-4 py-3 text-xs text-foreground placeholder-neutral-500 focus:outline-none focus:border-primary font-light transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g., +1 (555) 019-9231"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-background border border-border rounded-2xl px-4 py-3 text-xs text-foreground placeholder-neutral-500 focus:outline-none focus:border-primary font-light transition-colors"
                />
              </div>
            </div>

            {/* Row 2: Email & Event Dropdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g., sarah@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-background border border-border rounded-2xl px-4 py-3 text-xs text-foreground placeholder-neutral-500 focus:outline-none focus:border-primary font-light transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold">Shoot Type *</label>
                <select
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                  className="w-full bg-background border border-border rounded-2xl px-4 py-3.5 text-xs text-foreground focus:outline-none focus:border-primary font-light transition-colors cursor-pointer"
                >
                  {eventTypes.map(type => (
                    <option key={type} value={type} className="bg-card text-foreground">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3: Date & Slots */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold">Preferred Date *</label>
                <div className="relative">
                  <CalendarIcon className="w-4 h-4 text-primary absolute left-4 top-3.5 stroke-[1.5]" />
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-background border border-border rounded-2xl pl-11 pr-4 py-3 text-xs text-foreground focus:outline-none focus:border-primary font-light transition-colors cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold">Available Hours *</label>
                <div className="grid grid-cols-2 gap-2">
                  {availableTimeSlots.map(time => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setFormData({ ...formData, timeSlot: time })}
                      className={`py-3 text-[10px] font-semibold rounded-full border transition-all duration-300 ${
                        formData.timeSlot === time
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-muted-foreground border-border hover:border-primary"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 4: Budget & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold">Allocated Budget (₹)</label>
                <input
                  type="number"
                  placeholder="e.g., 1200"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full bg-background border border-border rounded-2xl px-4 py-3 text-xs text-foreground placeholder-neutral-500 focus:outline-none focus:border-primary font-light transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold">Preferred Location</label>
                <input
                  type="text"
                  placeholder="e.g., Studio, Central Park NYC"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-background border border-border rounded-2xl px-4 py-3 text-xs text-foreground placeholder-neutral-500 focus:outline-none focus:border-primary font-light transition-colors"
                />
              </div>
            </div>

            {/* Note briefs */}
            <div className="flex flex-col gap-2">
              <label className="text-[9px] tracking-widest uppercase text-muted-foreground font-semibold">Creative Brief / Notes</label>
              <textarea
                rows={4}
                placeholder="Give us a short description of styling presets, garments, color palettes, or visual references you love..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-background border border-border rounded-2xl px-4 py-3 text-xs text-foreground placeholder-neutral-500 focus:outline-none focus:border-primary font-light transition-colors resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground font-bold rounded-full text-[10px] tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 mt-4"
            >
              {isSubmitting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                  Registering Slot...
                </>
              ) : (
                <>
                  Request Booking Date
                  <ChevronRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>

          </form>

        </div>

      </div>

      {/* Confirmation Success Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0b0b0b]/90 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.98, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: 10 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-card border border-border rounded-2xl p-8 max-w-md w-full relative text-center"
            >
              {/* Close icon */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Success Badge */}
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-6 h-6 text-primary stroke-[1.5]" />
              </div>

              <h2 className="text-2xl font-serif text-foreground mb-2 leading-none">Slot Pre-Registered!</h2>
              <p className="text-xs text-muted-foreground font-serif font-light leading-relaxed mb-6">
                Your session request on <strong className="text-foreground font-normal">{formData.date}</strong> at <strong className="text-foreground font-normal">{formData.timeSlot}</strong> has been saved. A studio manager will reach out within 12 hours.
              </p>

              <div className="bg-background border border-border rounded-xl p-4 text-left flex flex-col gap-2 text-xs mb-8 font-sans">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Client name:</span>
                  <span className="text-foreground font-semibold">{formData.name}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Shoot Type:</span>
                  <span className="text-foreground font-semibold">{formData.eventType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time Slot:</span>
                  <span className="text-foreground font-semibold">{formData.timeSlot}</span>
                </div>
              </div>

              <button
                onClick={handleCloseModal}
                className="w-full py-3.5 bg-primary text-primary-foreground font-semibold text-[10px] tracking-widest uppercase rounded-full hover:bg-accent hover:text-accent-foreground transition-colors font-sans"
              >
                Return to Site
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
export default Booking;
