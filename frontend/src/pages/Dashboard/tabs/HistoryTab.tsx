import { ShieldCheck, ShieldAlert, Clock, MessageSquareText } from 'lucide-react';

interface ScanItem {
  id: number;
  url: string;
  normalized_url: string;
  verdict: string;
  confidence_score: number;
  reasoning: string;
  scanned_at: string;
}

interface HistoryTabProps {
  scans: ScanItem[];
  setSelectedScan: (scan: ScanItem) => void;
  selectedScan: ScanItem | null;
}

const HistoryTab = ({ scans, setSelectedScan, selectedScan }: HistoryTabProps) => {
  return (
    <div className="space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Scan History</h1>
        <p className="text-slate-500 font-medium mt-1">Review all past link analyses and Explainable AI breakdowns.</p>
      </div>

      {/* Selected Scan Detail Callout */}
      {selectedScan && (
        <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-6 sm:p-8 flex items-start gap-4">
          <div className="bg-blue-100 p-3 rounded-xl text-blue-600 flex-shrink-0">
            <MessageSquareText className="w-6 h-6" />
          </div>
          <div className="text-left space-y-2">
            <h5 className="font-extrabold text-slate-900 text-lg">AI Decision Reasoning</h5>
            <p className="text-sm text-slate-400 font-mono font-medium truncate max-w-lg">{selectedScan.url}</p>
            <p className="text-slate-600 leading-relaxed font-medium pt-1">{selectedScan.reasoning}</p>
            <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-slate-500">
              <span>Verdict: <span className={selectedScan.verdict === "Safe" ? "text-green-600" : "text-red-600"}>{selectedScan.verdict}</span></span>
              <span>Confidence Score: {selectedScan.confidence_score}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Complete Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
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
              {scans.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-400">No scans found. Start scanning links on your overview tab!</td>
                </tr>
              ) : (
                scans.map((scan) => (
                  <tr 
                    key={scan.id} 
                    className={`hover:bg-slate-50/50 transition-colors cursor-pointer ${
                      selectedScan?.id === scan.id ? 'bg-slate-50' : ''
                    }`}
                    onClick={() => setSelectedScan(scan)}
                  >
                    <td className="py-4 px-6 text-slate-800 truncate max-w-[340px] font-mono">{scan.url}</td>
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HistoryTab;