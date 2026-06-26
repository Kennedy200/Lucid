import { Zap, BarChart3, MessageSquareText, ShieldCheck, Fingerprint, Activity } from 'lucide-react';

const Features = () => {
  return (
    <section id="features" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">
            Core Features
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Powerful under the hood.<br className="hidden sm:block" /> Simple on the surface.
          </h3>
          <p className="text-lg text-slate-600">
            We combined state-of-the-art machine learning with intuitive design. Get the accuracy of an enterprise security tool with the simplicity of a search engine.
          </p>
        </div>

        <div className="space-y-24 md:space-y-32">
          
          {/* Feature 1: The ML Detection (Left Text, Right Graphic) */}
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 text-blue-600 mb-2">
                <Zap className="w-6 h-6" />
              </div>
              {/* Surface */}
              <h4 className="text-3xl font-bold text-slate-900">Lightning-fast threat detection.</h4>
              {/* Nature */}
              <p className="text-lg text-slate-600 leading-relaxed">
                Paste a URL and get a verdict instantly. Under the surface, our XGBoost engine is extracting and analyzing 17 unique lexical and host-based features—from URL entropy to WHOIS domain age—without ever needing to render dangerous page content.
              </p>
              <ul className="text-left space-y-3 pt-4">
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <ShieldCheck className="w-5 h-5 text-blue-500" /> 95%+ Laboratory Accuracy
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <Activity className="w-5 h-5 text-blue-500" /> Real-time DNS & SSL verification
                </li>
              </ul>
            </div>
            
            {/* Visual Mockup */}
            <div className="w-full md:w-1/2">
              <div className="bg-white p-6 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
                <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <div className="ml-2 px-3 py-1 bg-slate-100 rounded-md text-xs text-slate-500 font-mono w-full truncate">
                    http://secure-login.paypa1.update-account.com
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-100">
                    <span className="text-sm font-semibold text-red-900">Verdict</span>
                    <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full">MALICIOUS</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-600">Confidence Score</span>
                    <span className="text-sm font-bold text-slate-900">98.4%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-600">Extraction Time</span>
                    <span className="text-sm font-bold text-slate-900">240ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Explainable AI (Right Text, Left Graphic) */}
          <div className="flex flex-col-reverse md:flex-row items-center gap-12 lg:gap-20">
            {/* Visual Mockup */}
            <div className="w-full md:w-1/2">
              <div className="bg-white p-6 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 bg-blue-500 h-full"></div>
                <h5 className="font-bold text-slate-900 mb-6">SHAP Feature Importance</h5>
                <div className="space-y-4">
                  {/* Mock Bar Chart Rows */}
                  <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600 uppercase">Domain Age (2 days)</span>
                      <span className="text-xs font-bold text-red-500">+ 0.35</span>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-slate-100">
                      <div style={{ width: "75%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-red-500"></div>
                    </div>
                  </div>
                  <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600 uppercase">URL Length (84 chars)</span>
                      <span className="text-xs font-bold text-red-500">+ 0.22</span>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-slate-100">
                      <div style={{ width: "45%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-red-500"></div>
                    </div>
                  </div>
                  <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600 uppercase">Has HTTPS</span>
                      <span className="text-xs font-bold text-blue-500">- 0.05</span>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-slate-100">
                      <div style={{ width: "15%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 text-blue-600 mb-2">
                <BarChart3 className="w-6 h-6" />
              </div>
              {/* Surface */}
              <h4 className="text-3xl font-bold text-slate-900">See the exact red flags.</h4>
              {/* Nature */}
              <p className="text-lg text-slate-600 leading-relaxed">
                We pull back the curtain on the AI. Using SHAP (Shapley Additive exPlanations) and LIME, Lucid visually plots exactly which features pushed the decision toward "Malicious" and which pointed toward "Safe."
              </p>
              <ul className="text-left space-y-3 pt-4">
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <Fingerprint className="w-5 h-5 text-blue-500" /> Individual URL analysis (Local explanations)
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <BarChart3 className="w-5 h-5 text-blue-500" /> Visual force plots for easy scanning
                </li>
              </ul>
            </div>
          </div>

          {/* Feature 3: Plain English (Left Text, Right Graphic) */}
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 text-blue-600 mb-2">
                <MessageSquareText className="w-6 h-6" />
              </div>
              {/* Surface */}
              <h4 className="text-3xl font-bold text-slate-900">Cybersecurity, translated for humans.</h4>
              {/* Nature */}
              <p className="text-lg text-slate-600 leading-relaxed">
                Graphs are great, but words are better. Based on Cognitive Load Theory, we automatically translate the complex mathematical weights from the AI into a simple, readable sentence. It protects you today, and teaches you for tomorrow.
              </p>
            </div>
            
            {/* Visual Mockup */}
            <div className="w-full md:w-1/2">
              <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 text-left">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-full mt-1">
                    <MessageSquareText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Lucid AI Conclusion</h5>
                    <p className="text-slate-600 leading-relaxed">
                      "We flagged this link as <span className="font-bold text-red-600">Malicious</span> primarily because the domain was <span className="font-semibold text-slate-900">registered only 2 days ago</span> and it contains <span className="font-semibold text-slate-900">an unusual amount of hyphens</span> to trick you into thinking it's a Paypal URL."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;