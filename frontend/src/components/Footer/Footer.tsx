import { useState } from 'react';
import { Send, CheckCircle2, ShieldCheck, Mail } from 'lucide-react';

const Footer = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate a network request delay (1.5 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Optional: Reset the form success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <footer id="contact" className="bg-white border-t border-slate-200 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= CONTACT SECTION ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          
          {/* Left Side: Contact Info */}
          <div>
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">
              Get in Touch
            </h2>
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
              Let's make the internet safer, together.
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Whether you are a university looking to integrate Lucid for your students, or just someone with a question about Explainable AI, we'd love to hear from you.
            </p>
            <div className="flex items-center gap-3 text-slate-600 font-medium">
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                <Mail className="w-5 h-5" />
              </div>
              hello@lucid-ai.com
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-in fade-in duration-500">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h4>
                <p className="text-slate-600">
                  Thank you for reaching out. Our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-sm font-semibold text-slate-700">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-sm font-semibold text-slate-700">Message</label>
                  <textarea 
                    id="message" 
                    required 
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-bold text-lg px-8 py-3.5 rounded-xl hover:bg-blue-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-md"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  {!isSubmitting && <Send className="w-5 h-5" />}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ================= FOOTER LINKS SECTION ================= */}
        <div className="border-t border-slate-200 pt-16 pb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            
            {/* Brand Column */}
            <div className="col-span-2 lg:col-span-2 pr-8">
              <div className="flex items-center gap-2 mb-6">
                <img 
                  src="/logo.png" 
                  alt="Lucid Logo" 
                  className="h-8 w-auto object-contain" 
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <span className="font-extrabold text-xl tracking-tight text-slate-900">
                  Lucid<span className="text-blue-600">.</span>
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Empowering users through Explainable AI. Don't just block phishing attacks—understand exactly how they work to protect yourself better tomorrow.
              </p>
            </div>

            {/* Dummy Link Columns */}
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Product</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">URL Scanner</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Explainable AI</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">API Access</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Documentation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-4">Company</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">About Us</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Research Thesis</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Blog</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Copyright Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-100">
            <p className="text-sm text-slate-400">
              &copy; {new Date().getFullYear()} Lucid AI. All rights reserved.
            </p>
            <div className="flex items-center gap-2 mt-4 md:mt-0 text-sm text-slate-400">
              <ShieldCheck className="w-4 h-4" /> Designed for security & transparency.
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;