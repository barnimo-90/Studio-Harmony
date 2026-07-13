"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    service: "Music Production",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      setIsSuccess(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        service: "Music Production",
        message: ""
      });
    } catch (error: any) {
      setSubmitError(error.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      id="contact" 
      className="py-32 bg-zinc-950 relative border-t border-white/5"
      style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.03) 0%, transparent 70%)' }}
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Column: Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold font-space uppercase tracking-tighter mb-6 text-white">
              Let&apos;s Create <br /> <span className="text-white/50">Together</span>
            </h2>
            <p className="text-lg text-gray-400 font-light mb-12 max-w-md">
              Ready to bring your vision to life? Get in touch with our team to book a session or discuss your project.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="p-4 bg-zinc-900 border border-white/5 rounded-full group-hover:bg-white transition-colors duration-500">
                  <Mail className="w-6 h-6 text-white group-hover:text-black transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white/50 mb-1 font-bold font-space">Email</h4>
                  <a href="mailto:iambarnimo@gmail.com" className="text-xl hover:text-white transition-colors text-gray-300">iambarnimo@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="p-4 bg-zinc-900 border border-white/5 rounded-full group-hover:bg-white transition-colors duration-500">
                  <Phone className="w-6 h-6 text-white group-hover:text-black transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white/50 mb-1 font-bold font-space">Phone / Whatsapp</h4>
                  <div className="flex flex-col">
                    <a href="tel:+919734334886" className="text-xl hover:text-white transition-colors text-gray-300">+91 9734334886</a>
                    <a href="tel:+919609639725" className="text-xl hover:text-white transition-colors text-gray-300">+91 9609639725</a>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="p-4 bg-zinc-900 border border-white/5 rounded-full group-hover:bg-white transition-colors duration-500">
                  <MapPin className="w-6 h-6 text-white group-hover:text-black transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white/50 mb-1 font-bold font-space">Studio</h4>
                  <p className="text-xl text-gray-300 max-w-[250px]">Swarnamoyee Road, Berhampore, West Bengal 742101</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <div className="w-full lg:w-1/2 relative z-[99999]">
            <div className="bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-10 relative flex items-center shadow-2xl">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center text-center space-y-6 w-full animate-in fade-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-space font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-gray-400">Thank you for reaching out. We will get back to you shortly.</p>
                  </div>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="px-8 py-3 mt-4 border border-white/20 rounded-full text-white hover:bg-white hover:text-black transition-colors uppercase tracking-widest text-sm font-bold cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  className="space-y-6 w-full animate-in fade-in duration-500 relative z-50"
                >
                  {submitError && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <p className="text-sm">{submitError}</p>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-bold uppercase tracking-widest text-white/70 font-space cursor-pointer">First Name</label>
                      <input 
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        type="text" 
                        className="w-full bg-transparent border-b border-white/20 focus:border-white px-0 py-3 text-white focus:outline-none transition-colors" 
                        placeholder="John" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-bold uppercase tracking-widest text-white/70 font-space cursor-pointer">Last Name</label>
                      <input 
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        type="text" 
                        className="w-full bg-transparent border-b border-white/20 focus:border-white px-0 py-3 text-white focus:outline-none transition-colors" 
                        placeholder="Doe" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold uppercase tracking-widest text-white/70 font-space cursor-pointer">Email</label>
                    <input 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      type="email" 
                      className="w-full bg-transparent border-b border-white/20 focus:border-white px-0 py-3 text-white focus:outline-none transition-colors" 
                      placeholder="john@example.com" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-bold uppercase tracking-widest text-white/70 font-space cursor-pointer">Service Interested In</label>
                    <select 
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white/90 focus:outline-none focus:border-white transition-colors [&>option]:bg-zinc-900 cursor-pointer"
                    >
                      <option value="Music Production">Music Production</option>
                      <option value="Podcast Recording">Podcast Recording</option>
                      <option value="Video Editing">Video Editing</option>
                      <option value="Academy Enrollment">Academy Enrollment</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold uppercase tracking-widest text-white/70 font-space cursor-pointer">Message</label>
                    <textarea 
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      minLength={10}
                      rows={4} 
                      className="w-full bg-transparent border-b border-white/20 focus:border-white px-0 py-3 text-white focus:outline-none transition-colors resize-none" 
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-white text-black rounded-full font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors mt-4 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
