import { Link, Cpu, BookOpen } from 'lucide-react';

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-white border-t border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">
            System Workflow
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            From suspicious link to clear answer in milliseconds.
          </h3>
          <p className="text-lg text-slate-600">
            You don't need a degree in cybersecurity to use Lucid. Just paste the link, and let our architecture do the heavy lifting behind the scenes.
          </p>
        </div>

        {/* 3-Step Process Layout */}
        <div className="relative">
          
          {/* Connecting Line (Only visible on Desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            
            {/* Step 1 */}
            <div className="relative group text-center px-4">
              <div className="mx-auto w-24 h-24 bg-white border-4 border-slate-50 rounded-full flex items-center justify-center shadow-xl shadow-blue-900/5 mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                <Link className="w-8 h-8 text-blue-600" />
              </div>
              <div className="absolute -top-4 -right-2 md:right-10 text-8xl font-extrabold text-slate-50 opacity-50 -z-10 group-hover:text-blue-50 transition-colors">
                1
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-3">Paste & Extract</h4>
              <p className="text-slate-600 leading-relaxed">
                You enter a URL. Our backend instantly strips it down and extracts 17 structural and host-based features (like domain age and character entropy) without ever rendering the dangerous page.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative group text-center px-4">
              <div className="mx-auto w-24 h-24 bg-white border-4 border-slate-50 rounded-full flex items-center justify-center shadow-xl shadow-blue-900/5 mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                <Cpu className="w-8 h-8 text-blue-600" />
              </div>
              <div className="absolute -top-4 -right-2 md:right-10 text-8xl font-extrabold text-slate-50 opacity-50 -z-10 group-hover:text-blue-50 transition-colors">
                2
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-3">AI Analysis</h4>
              <p className="text-slate-600 leading-relaxed">
                The extracted data is fed into our trained XGBoost Machine Learning model. It evaluates the patterns against thousands of known phishing profiles to generate a precise Confidence Score.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative group text-center px-4">
              <div className="mx-auto w-24 h-24 bg-white border-4 border-slate-50 rounded-full flex items-center justify-center shadow-xl shadow-blue-900/5 mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <div className="absolute -top-4 -right-2 md:right-10 text-8xl font-extrabold text-slate-50 opacity-50 -z-10 group-hover:text-blue-50 transition-colors">
                3
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-3">Explain & Educate</h4>
              <p className="text-slate-600 leading-relaxed">
                Before showing you the result, SHAP and LIME algorithms reverse-engineer the AI's decision. You receive a definitive Safe/Malicious verdict paired with a plain-English explanation.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;