import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  History, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Search, 
  ShieldAlert, 
  ShieldCheck, 
  Clock, 
  ArrowUpRight, 
  MessageSquareText,
  AlertCircle
} from 'lucide-react';

// Import separated tabs
import HistoryTab from './tabs/HistoryTab';
import SettingsTab from './tabs/SettingsTab';

interface ScanItem {
  id: number;
  url: string;
  normalized_url: string;
  verdict: string;
  confidence_score: number;
  reasoning: string;
  scanned_at: string;
}

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'settings'>('overview');
  const navigate = useNavigate();

  // Data States
  const [user, setUser] = useState<{ full_name: string; email: string } | null>(null);
  const [scans, setScans] = useState<ScanItem[]>([]);
  const [selectedScan, setSelectedScan] = useState<ScanItem | null>(null);
  
  // Interaction States
  const [urlInput, setUrlInput] = useState('');
  const [scanLoading, setScanLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    try {
      const userRes = await fetch("http://localhost:8000/api/v1/auth/me", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (!userRes.ok) throw new Error();
      const userData = await userRes.json();
      setUser(userData);

      const scansRes = await fetch("http://localhost:8000/api/v1/auth/scans", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (scansRes.ok) {
        const scansData = await scansRes.json();
        setScans(scansData);
        if (scansData.length > 0) setSelectedScan(scansData[0]);
      }
    } catch {
      localStorage.removeItem("token");
      navigate("/login");
    }
  };

  const handleScanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput) return;
    setScanLoading(true);
    setError('');

    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:8000/api/v1/auth/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ url: urlInput })
      });
      if (!response.ok) throw new Error("Failed to scan URL.");
      const newScan = await response.json();
      setScans(prev => [newScan, ...prev]);
      setSelectedScan(newScan);
      setUrlInput('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setScanLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const totalScans = scans.length;
  const threatsBlocked = scans.filter(s => s.verdict.toLowerCase() === "malicious").length;
  const verifiedSafe = scans.filter(s => s.verdict.toLowerCase() === "safe").length;
  const avatarLetter = user ? user.full_name.charAt(0).toUpperCase() : 'U';

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* ================= SIDEBAR ================= */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-slate-200 p-6 justify-between fixed h-full z-30">
        <div className="space-y-8">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Lucid Logo" className="h-8 w-auto object-contain" />
            <span className="font-extrabold text-xl tracking-tight text-slate-900">
              Lucid<span className="text-blue-600">.</span>
            </span>
          </div>

          <nav className="space-y-1.5">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${
                activeTab === 'overview' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              Overview
            </button>
            <button 
              onClick={() => setActiveTab('history')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${
                activeTab === 'history' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <History className="w-5 h-5" />
              Scan History
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${
                activeTab === 'settings' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Settings className="w-5 h-5" />
              Settings
            </button>
          </nav>
        </div>

        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-all">
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200 h-20 flex items-center px-6 justify-between lg:justify-end">
          <button className="lg:hidden p-2 text-slate-600" onClick={() => setIsSidebarOpen(true)}>
            <Menu className="w-7 h-7" />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-700">
              {avatarLetter}
            </div>
            <span className="font-semibold text-slate-700 hidden sm:inline">{user?.full_name || 'Loading...'}</span>
          </div>
        </header>

        <main className="p-6 sm:p-10 space-y-8 max-w-5xl w-full mx-auto flex-1">
          
          {/* Render Tab 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome, {user?.full_name.split(' ')[0]}!</h1>
                <p className="text-slate-500 font-medium mt-1">Check links and review your personal security statistics.</p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h4 className="font-bold text-slate-900 text-lg">Analyze a New Link</h4>
                <form onSubmit={handleScanSubmit} className="relative flex items-center w-full rounded-2xl bg-slate-50 border border-slate-200 focus-within:ring-4 focus-within:ring-blue-500/10 focus-within:border-blue-500 transition-all p-1.5">
                  <div className="pl-3 text-slate-400">
                    <Search className="w-5 h-5" />
                  </div>
                  <input 
                    type="url" 
                    required
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="Paste suspicious link here..." 
                    className="flex-1 py-3 px-2 text-slate-900 placeholder-slate-400 bg-transparent outline-none text-base"
                  />
                  <button type="submit" disabled={scanLoading} className="bg-slate-900 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-slate-800 transition-colors">
                    {scanLoading ? "Scanning..." : "Scan"}
                  </button>
                </form>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-blue-50 text-blue-600"><Clock className="w-7 h-7" /></div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Total Scans</p>
                    <p className="text-3xl font-extrabold text-slate-900 mt-1">{totalScans}</p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-red-50 text-red-600"><ShieldAlert className="w-7 h-7" /></div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Threats Blocked</p>
                    <p className="text-3xl font-extrabold text-slate-900 mt-1">{threatsBlocked}</p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-green-50 text-green-600"><ShieldCheck className="w-7 h-7" /></div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Verified Safe</p>
                    <p className="text-3xl font-extrabold text-slate-900 mt-1">{verifiedSafe}</p>
                  </div>
                </div>
              </div>

              {selectedScan && (
                <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-6 sm:p-8 flex items-start gap-4 transition-all duration-300">
                  <div className="bg-blue-100 p-3 rounded-xl text-blue-600 flex-shrink-0">
                    <MessageSquareText className="w-6 h-6" />
                  </div>
                  <div className="text-left space-y-2">
                    <h5 className="font-extrabold text-slate-900 text-lg">AI Decision Reasoning</h5>
                    <p className="text-sm text-slate-400 font-mono font-medium truncate max-w-lg">{selectedScan.url}</p>
                    <p className="text-slate-600 leading-relaxed font-medium pt-1">{selectedScan.reasoning}</p>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                  <h4 className="font-bold text-slate-900 text-lg">Recent Scans</h4>
                  <button onClick={() => setActiveTab('history')} className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                    View All <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold border-b border-slate-100">
                        <th className="py-4 px-6">URL Link</th>
                        <th className="py-4 px-6">Verdict</th>
                        <th className="py-4 px-6">AI Confidence</th>
                        <th className="py-4 px-6 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm font-medium">
                      {scans.slice(0, 4).map((scan) => (
                        <tr key={scan.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer" onClick={() => setSelectedScan(scan)}>
                          <td className="py-4 px-6 text-slate-800 truncate max-w-[240px] font-mono">{scan.url}</td>
                          <td className="py-4 px-6">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                              scan.verdict === "Safe" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                            }`}>
                              {scan.verdict}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-slate-600">{scan.confidence_score}%</td>
                          <td className="py-4 px-6 text-blue-600 font-bold text-right hover:text-blue-700">
                            Explain
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* Render Tab 2: HISTORY */}
          {activeTab === 'history' && (
            <HistoryTab scans={scans} setSelectedScan={setSelectedScan} selectedScan={selectedScan} />
          )}

          {/* Render Tab 3: SETTINGS */}
          {activeTab === 'settings' && (
            <SettingsTab user={user} />
          )}

        </main>
      </div>
    </div>
  );
};

export default Dashboard;