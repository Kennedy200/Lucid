import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqData = [
  {
    question: "Do I need to be a cybersecurity expert to use this?",
    answer: "Not at all. Lucid was specifically designed for students and everyday internet users. While our backend uses complex Machine Learning, the interface gives you simple, plain-English explanations so anyone can understand why a link is dangerous."
  },
  {
    question: "How does Explainable AI (XAI) actually work?",
    answer: "Most AI models give you a 'Safe' or 'Malicious' answer without showing their work. We use frameworks called SHAP and LIME to reverse-engineer the AI's decision. They calculate exactly how much weight the AI gave to specific red flags—like a newly registered domain or an unusual IP address—and we display that reasoning to you."
  },
  {
    question: "Is it safe to paste a malicious URL into the search bar?",
    answer: "Yes. Our system only extracts structural data (like URL length, characters) and host data (like WHOIS records and DNS). We never actually 'click' the link or render the dangerous HTML content, keeping both you and our servers completely safe."
  },
  {
    question: "Why not just use a traditional blacklist like Google Safe Browsing?",
    answer: "Blacklists are great, but they are reactive. Attackers spin up thousands of new phishing sites daily and abandon them within hours. It often takes 12-24 hours for a new site to appear on a blacklist. Our AI looks for phishing patterns, meaning we can catch 'Zero-Day' (brand new) phishing links before anyone has reported them."
  },
  {
    question: "Is this a browser extension?",
    answer: "Currently, Lucid is a standalone web application. You simply copy a suspicious link from an email, WhatsApp, or text message, and paste it into our search bar to verify it before clicking."
  }
];

const FAQ = () => {
  // State to track which FAQ item is currently open (null means all are closed)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    // If clicking the currently open item, close it. Otherwise, open the new one.
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">
            Got Questions?
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h3>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div 
                key={index} 
                className={`border rounded-2xl bg-white transition-all duration-300 ${
                  isOpen ? 'border-blue-500 shadow-md shadow-blue-900/5' : 'border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                {/* Accordion Header (Clickable) */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className={`text-lg font-semibold transition-colors ${
                    isOpen ? 'text-blue-600' : 'text-slate-900'
                  }`}>
                    {faq.question}
                  </span>
                  
                  {/* Plus/Minus Icon */}
                  <div className={`flex-shrink-0 ml-4 p-2 rounded-full transition-colors ${
                    isOpen ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-400'
                  }`}>
                    {isOpen ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {/* Accordion Body (Collapsible) */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6 pt-2 text-slate-600 leading-relaxed border-t border-slate-50 mx-6">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;