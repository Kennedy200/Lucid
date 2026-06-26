import { Brain, Eye, GraduationCap, CheckCircle2, XCircle, Lightbulb } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Professional Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">
            About Lucid
          </h2>
          
          {/* Professional Main Headline */}
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Shedding light on black-box threat detection.
          </h3>
          
          {/* Professional Subtext */}
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            While traditional machine learning models are highly accurate at catching phishing URLs, they operate as opaque "black boxes." They refuse to explain how they reached their conclusion. Lucid is built on Explainable AI (XAI) to translate complex algorithmic decisions into transparent, actionable insights for everyday users.
          </p>

          {/* The Joke / Analogy in a subtle, sleek callout box */}
          <div className="inline-flex text-left items-start sm:items-center gap-4 p-5 rounded-2xl bg-blue-50/50 border border-blue-100 max-w-2xl mx-auto transition-all hover:bg-blue-50">
            <div className="bg-white p-2.5 rounded-xl shadow-sm text-blue-600 flex-shrink-0 mt-1 sm:mt-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <p className="text-sm md:text-base text-slate-600 italic">
              <span className="font-semibold text-slate-800 not-italic block sm:inline">The problem we're solving: </span> 
              An AI that says "Malicious" without explaining why is like a doctor saying "You're sick" and walking away.
            </p>
          </div>
        </div>

        {/* 3-Column Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {/* Card 1 */}
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:shadow-blue-900/5 transition-all">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <Brain className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-3">Smart, but not a snob</h4>
            <p className="text-slate-600 leading-relaxed">
              Under the hood, we run complex XGBoost and Random Forest algorithms. On the screen, we translate the math into plain, human English.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:shadow-blue-900/5 transition-all">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <Eye className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-3">Total Transparency</h4>
            <p className="text-slate-600 leading-relaxed">
              Using SHAP and LIME frameworks, we pinpoint the exact traits (like hidden IP addresses or fake subdomains) making a URL look suspicious.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:shadow-blue-900/5 transition-all">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-3">Built for Students</h4>
            <p className="text-slate-600 leading-relaxed">
              Don't just block threats—learn from them. Our goal is to train your brain to spot phishing tactics independently over time.
            </p>
          </div>
        </div>

        {/* Clean, Mobile-Responsive Comparison Table */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h4 className="text-3xl font-extrabold text-slate-900">How Lucid is different</h4>
          </div>
          
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr>
                  <th className="py-5 px-6 font-semibold text-slate-900 w-1/3 bg-slate-50 border-b border-slate-200 text-lg">
                    Feature
                  </th>
                  <th className="py-5 px-6 font-semibold text-slate-500 w-1/3 bg-slate-50 border-b border-slate-200 text-lg">
                    Standard Scanners
                  </th>
                  <th className="py-5 px-6 font-bold text-blue-700 w-1/3 bg-blue-50/50 border-b border-blue-100 text-lg">
                    Lucid AI
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="group">
                  <td className="py-5 px-6 text-slate-800 font-medium group-hover:bg-slate-50/50 transition-colors">
                    Verdict Delivery
                  </td>
                  <td className="py-5 px-6 text-slate-500 group-hover:bg-slate-50/50 transition-colors">
                    Just "Safe" or "Malicious"
                  </td>
                  <td className="py-5 px-6 text-slate-900 font-semibold bg-blue-50/20 group-hover:bg-blue-50/40 transition-colors">
                    Verdict + Confidence Score
                  </td>
                </tr>
                <tr className="group">
                  <td className="py-5 px-6 text-slate-800 font-medium group-hover:bg-slate-50/50 transition-colors">
                    Explanation
                  </td>
                  <td className="py-5 px-6 text-slate-500 group-hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" /> 
                      <span>None provided</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-slate-900 font-semibold bg-blue-50/20 group-hover:bg-blue-50/40 transition-colors">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" /> 
                      <span>Plain-English reasoning</span>
                    </div>
                  </td>
                </tr>
                <tr className="group">
                  <td className="py-5 px-6 text-slate-800 font-medium group-hover:bg-slate-50/50 transition-colors">
                    Visual Proof (XAI)
                  </td>
                  <td className="py-5 px-6 text-slate-500 group-hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" /> 
                      <span>Hidden Black Box</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-slate-900 font-semibold bg-blue-50/20 group-hover:bg-blue-50/40 transition-colors">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" /> 
                      <span>SHAP & LIME charts</span>
                    </div>
                  </td>
                </tr>
                <tr className="group">
                  <td className="py-5 px-6 text-slate-800 font-medium group-hover:bg-slate-50/50 transition-colors">
                    Educational Value
                  </td>
                  <td className="py-5 px-6 text-slate-500 group-hover:bg-slate-50/50 transition-colors">
                    Creates reliance on the tool
                  </td>
                  <td className="py-5 px-6 text-slate-900 font-semibold bg-blue-50/20 group-hover:bg-blue-50/40 transition-colors">
                    Builds user critical thinking
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;