import { useState, useEffect } from 'react';
import { ArrowRight, Lock, Mail, User, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const SignUp = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  // Form States
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Status States
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/v1/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          full_name: fullName,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle database validation or duplicate email errors from FastAPI
        throw new Error(data.detail || "Something went wrong during signup.");
      }

      // Success: Show confirmation and redirect to login after 2 seconds
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* ================= LEFT SIDE: BLUE STYLED & ANIMATED ================= */}
      <div className="hidden md:flex md:w-1/2 relative bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 overflow-hidden flex-col justify-between p-12 lg:p-20">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-10 -right-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <Link to="/" className="relative z-10 flex items-center gap-2 hover:opacity-90 transition-opacity w-fit">
          <div className="bg-white p-1.5 rounded-lg shadow-sm">
            <img 
              src="/logo.png" 
              alt="Lucid Logo" 
              className="h-7 w-auto object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-white">
            Lucid<span className="text-blue-400">.</span>
          </span>
        </Link>

        <div className={`relative z-10 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Don't click that suspicious link. <br/>
            <span className="text-blue-300">Analyze it first.</span>
          </h1>
          <p className="text-lg text-blue-100 leading-relaxed max-w-md">
            Join Lucid to instantly check shady links from emails or text messages. We don't just block scams—we show you exactly how to spot them yourself.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-4 text-blue-200 text-sm font-medium border-t border-blue-500/30 pt-6">
          <div className="flex -space-x-3">
            <img className="w-10 h-10 rounded-full border-2 border-blue-800 object-cover" src="https://i.pravatar.cc/100?img=32" alt="User 1" />
            <img className="w-10 h-10 rounded-full border-2 border-blue-800 object-cover" src="https://i.pravatar.cc/100?img=47" alt="User 2" />
            <img className="w-10 h-10 rounded-full border-2 border-blue-800 object-cover" src="https://i.pravatar.cc/100?img=12" alt="User 3" />
          </div>
          <p>Trusted by over 10,000+ students globally.</p>
        </div>
      </div>

      {/* ================= RIGHT SIDE: SIGN UP FORM ================= */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 overflow-y-auto relative">
        <div className="md:hidden absolute top-8 left-8 flex items-center gap-2 mb-8">
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="/logo.png" 
              alt="Lucid Logo" 
              className="h-8 w-auto object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <span className="font-extrabold text-2xl tracking-tight text-slate-900">
              Lucid<span className="text-blue-600">.</span>
            </span>
          </Link>
        </div>

        <div className="w-full max-w-md space-y-8 mt-12 md:mt-0">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Create an account</h2>
            <p className="text-slate-500 font-medium">Enter your details to get started for free.</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="flex items-center gap-2 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm font-medium animate-in fade-in">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Success Alert */}
          {success && (
            <div className="flex items-center gap-2 p-4 rounded-xl bg-green-50 border border-green-100 text-green-700 text-sm font-medium animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <span>Account created successfully! Redirecting...</span>
            </div>
          )}

          <form onSubmit={handleSignUp} className="space-y-5 mt-8">
            {/* Full Name Input */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="h-5 w-5" />
                </div>
                <input 
                  type="text" 
                  required 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50 focus:bg-white"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input 
                  type="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50 focus:bg-white"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-5 w-5" />
                </div>
                <input 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50 focus:bg-white"
                  placeholder="••••••••"
                />
              </div>
              <p className="text-xs text-slate-500 font-medium pt-1">Must be at least 8 characters long.</p>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isLoading || success}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white font-bold text-lg px-8 py-3.5 rounded-xl hover:bg-slate-800 transition-all shadow-md mt-4 disabled:opacity-75"
            >
              {isLoading ? "Creating Account..." : "Create Account"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="text-center pt-4">
            <p className="text-sm font-medium text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 font-bold hover:text-blue-700 transition-colors">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;