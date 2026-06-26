import { useState } from 'react';
import { Menu, X, Search, ArrowRight, ShieldAlert } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput) return;
    navigate('/signup');
    
    // Redirects the user to the Sign Up page when they submit a URL
    window.location.href = '/signup';
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* ================= HEADER SECTION ================= */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo Section - Now using your logo.png */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <img 
                src="/logo.png" 
                alt="Lucid Logo" 
                className="h-10 w-auto object-contain" 
                onError={(e) => {
                  // Fallback just in case the logo isn't in the public folder yet
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <span className="font-extrabold text-2xl tracking-tight text-slate-900">
                Lucid<span className="text-blue-600">.</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
                How it Works
              </a>
              <a href="#faqs" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
                FAQs
              </a>
              <a href="#contact" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
                Contact
              </a>
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">
                Log in
              </Link>
              <Link to="/signup" className="text-sm font-bold bg-slate-900 text-white px-5 py-2.5 rounded-lg hover:bg-slate-800 shadow-sm transition-all">
                Try for free
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMobileMenu} className="text-slate-900 hover:text-blue-600 focus:outline-none p-2">
                {isMobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-4 pb-6 space-y-4 shadow-xl absolute w-full left-0">
            <a href="#features" className="block text-base font-semibold text-slate-600 hover:text-blue-600">Features</a>
            <a href="#how-it-works" className="block text-base font-semibold text-slate-600 hover:text-blue-600">How it Works</a>
            <a href="#faqs" className="block text-base font-semibold text-slate-600 hover:text-blue-600">FAQs</a>
            <a href="#contact" className="block text-base font-semibold text-slate-600 hover:text-blue-600">Contact</a>
            <div className="pt-4 flex flex-col space-y-3 border-t border-slate-100">
              <a href="/login" className="w-full text-center text-base font-semibold text-slate-600 border border-slate-200 py-3 rounded-lg hover:bg-slate-50 transition-colors">
                Log in
              </a>
              <a href="/signup" className="w-full text-center text-base font-bold bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-800 shadow-sm transition-all">
                Try for free
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ================= HERO SECTION ================= */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center pt-24 pb-32">
        
        {/* Subtle top badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold mb-8">
          <ShieldAlert className="h-4 w-4" />
          <span>Next-Gen Malicious URL Detection</span>
        </div>

        {/* Main Headline - Fixed Gradient Visibility */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl">
          Don't just block phishing.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">
            Understand why.
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl font-medium">
          Lucid uses Explainable AI to instantly scan URLs, detect threats, and teach you exactly why a link is dangerous in plain English.
        </p>

        {/* Big URL Search Bar */}
        <div className="mt-12 w-full max-w-3xl">
          <form 
            onSubmit={handleAnalyze}
            className="relative flex items-center w-full shadow-xl shadow-blue-900/5 rounded-2xl bg-white border border-slate-200 focus-within:ring-4 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all p-2"
          >
            <div className="pl-4 pr-2 flex items-center text-slate-400">
              <Search className="h-6 w-6" />
            </div>
            <input
              type="url"
              required
              placeholder="Paste a suspicious URL here..."
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="flex-1 w-full py-4 px-2 text-lg text-slate-900 placeholder-slate-400 bg-transparent outline-none"
            />
            <button
              type="submit"
              className="hidden sm:flex items-center gap-2 bg-blue-600 text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-md"
            >
              Analyze
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>
          
          {/* Mobile Submit Button */}
          <button
            onClick={handleAnalyze}
            className="mt-4 w-full sm:hidden flex justify-center items-center gap-2 bg-blue-600 text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-md"
          >
            Analyze Link
            <ArrowRight className="h-5 w-5" />
          </button>

          <p className="mt-4 text-sm text-slate-500 font-medium">
            Powered by XGBoost & SHAP
          </p>
        </div>

      </main>
    </div>
  );
};

export default Header;