'use client';
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/src/components/ui/button';

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email address.';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) newErrors.message = 'Message is required.';
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    // Simulate network delay for demo — replace with real API call in production
    await new Promise(resolve => setTimeout(resolve, 1200));
    setLoading(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-32 bg-[#0c0a09] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
              Get in <span className="text-amber-500">Touch</span>
            </h2>
            <p className="text-xl text-stone-400 mb-12 leading-relaxed">
              Have questions about our blends or want to visit our roastery? We'd love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-950/30 border border-amber-900/20 text-amber-500 group-hover:scale-110 transition-transform">
                  <Mail className="size-6" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">Email Us</h4>
                  <a href="mailto:hello@prc-shop-demo.example" className="text-stone-400 hover:text-amber-400 transition-colors">hello@prc-shop-demo.example</a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-950/30 border border-amber-900/20 text-amber-500 group-hover:scale-110 transition-transform">
                  <Phone className="size-6" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">Call Us</h4>
                  <a href="tel:+15550100199" className="text-stone-400 hover:text-amber-400 transition-colors">+1 (555) 010-0199</a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-950/30 border border-amber-900/20 text-amber-500 group-hover:scale-110 transition-transform">
                  <MapPin className="size-6" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">Visit Us</h4>
                  <p className="text-stone-400">123 Roastery Lane, Coffee Valley, CA 90210</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-stone-900/50 backdrop-blur-xl border border-stone-800 p-8 md:p-12 rounded-[2.5rem]"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <div className="size-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <CheckCircle className="size-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                <p className="text-stone-400 max-w-xs">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-amber-500 hover:underline text-sm font-medium"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-400 ml-1">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`w-full bg-stone-950 border rounded-2xl px-6 py-4 text-white focus:outline-none transition-colors ${errors.name ? 'border-rose-500' : 'border-stone-800 focus:border-amber-500'}`}
                    />
                    {errors.name && <p className="text-xs text-rose-400 ml-1">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-400 ml-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full bg-stone-950 border rounded-2xl px-6 py-4 text-white focus:outline-none transition-colors ${errors.email ? 'border-rose-500' : 'border-stone-800 focus:border-amber-500'}`}
                    />
                    {errors.email && <p className="text-xs text-rose-400 ml-1">{errors.email}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-400 ml-1">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className={`w-full bg-stone-950 border rounded-2xl px-6 py-4 text-white focus:outline-none transition-colors ${errors.subject ? 'border-rose-500' : 'border-stone-800 focus:border-amber-500'}`}
                  />
                  {errors.subject && <p className="text-xs text-rose-400 ml-1">{errors.subject}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-400 ml-1">Message</label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    className={`w-full bg-stone-950 border rounded-2xl px-6 py-4 text-white focus:outline-none transition-colors resize-none ${errors.message ? 'border-rose-500' : 'border-stone-800 focus:border-amber-500'}`}
                  ></textarea>
                  {errors.message && <p className="text-xs text-rose-400 ml-1">{errors.message}</p>}
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white rounded-2xl text-lg font-semibold flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin size-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <>Send Message <Send className="size-5" /></>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-amber-600/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-amber-900/5 blur-[120px] rounded-full"></div>
    </section>
  );
}
