import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, Download, Settings as SettingsIcon, BrainCircuit, TrendingUp, 
  ChevronDown, Wallet, Landmark, Coins, DollarSign, ArrowDown, Info, ShieldCheck, 
  Flame, TrendingDown, Target, Lightbulb
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  CartesianGrid, LineChart, Line, Legend 
} from "recharts";
import { useStore } from "../store/useStore";

// Simulation Logic: Yearly Growth rates for scenarios
const scenarios = {
  conservative: {
    stocks: 0.06,
    savings: 0.05,
    gold: 0.03,
    usd: 0.01,
    inflation: 0.03,
    cash: -0.03, // Real value loss
  },
  balanced: {
    stocks: 0.12,
    savings: 0.06,
    gold: 0.05,
    usd: 0.02,
    inflation: 0.04,
    cash: -0.04,
  },
  aggressive: {
    stocks: 0.22,
    savings: 0.07,
    gold: 0.08,
    usd: 0.03,
    inflation: 0.05,
    cash: -0.05,
  }
};

const initialAllocation = {
  stocks: 0.50,
  savings: 0.10,
  cash: 0.20,
  gold: 0.10,
  usd: 0.10
};

export default function Simulation() {
  const { allocation, stocks } = useStore();
  const [selectedScenario, setSelectedScenario] = useState<keyof typeof scenarios>("balanced");
  
  const stockValue = stocks.reduce((sum, s) => sum + (s.quantity * s.currentPrice), 0);
  const currentTotalValue = Object.values(allocation).reduce((a, b) => a + b, 0) - allocation.stocks + stockValue;

  const [initialCapital, setInitialCapital] = useState(currentTotalValue);
  const [monthlyContribution, setMonthlyContribution] = useState(50000000);
  const [years, setYears] = useState(10);
  const [displayMode, setDisplayMode] = useState<"nominal" | "real">("nominal");

  const generateForecast = () => {
    const data = [];
    const rates = scenarios[selectedScenario];
    let currentNominal = initialCapital;
    let currentReal = initialCapital;
    
    // Starting point
    data.push({
      year: 0,
      nominal: currentNominal,
      real: currentReal,
    });

    for (let i = 1; i <= years; i++) {
        // Growth calculation across asset classes
        const growthNominal = 
            (currentNominal * initialAllocation.stocks * (1 + rates.stocks)) +
            (currentNominal * initialAllocation.savings * (1 + rates.savings)) +
            (currentNominal * initialAllocation.gold * (1 + rates.gold)) +
            (currentNominal * initialAllocation.usd * (1 + rates.usd)) +
            (currentNominal * initialAllocation.cash * (1 + 0)); // Cash nominal stays same before additions
        
        // Add monthly contributions spread across assets (simplified)
        const totalContribution = monthlyContribution * 12;
        currentNominal = growthNominal + totalContribution;
        
        // Real value (inflation adjusted)
        // Cash loses value due to inflation in real terms
        currentReal = currentNominal / Math.pow(1 + rates.inflation, i);

        data.push({
          year: i,
          nominal: currentNominal,
          real: currentReal,
        });
    }
    return data;
  };

  const forecastData = generateForecast();
  const finalNominal = forecastData[forecastData.length - 1].nominal;
  const finalReal = forecastData[forecastData.length - 1].real;
  const totalProfit = finalNominal - initialCapital - (monthlyContribution * 12 * years);
  const roi = (totalProfit / (initialCapital + (monthlyContribution * 12 * years))) * 100;
  const cagr = (Math.pow(finalNominal / initialCapital, 1 / years) - 1) * 100;

  return (
    <div className="space-y-8 pb-24">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-on-surface">Mô Phỏng Tài Chính</h2>
          <p className="mt-2 text-on-surface-variant max-w-2xl leading-relaxed">
            Dự báo sự tăng trưởng của danh mục dựa trên 5 loại tài sản chính. 
            Mô phỏng sự kết hợp giữa tăng trưởng vốn, lãi suất kép, lạm phát và tích lũy hàng tháng.
          </p>
        </div>
        <div className="flex bg-surface-container-high rounded-xl p-1 border border-white/5">
           {(['nominal', 'real'] as const).map(m => (
             <button 
               key={m} 
               onClick={() => setDisplayMode(m)}
               className={cn(
                 "px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                 displayMode === m ? "bg-primary text-white shadow-xl shadow-primary/20" : "text-on-surface-variant hover:text-on-surface"
               )}
             >
               {m === 'nominal' ? 'Giá trị danh nghĩa' : 'Đã chỉnh lạm phát'}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        {/* Controls Panel */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel col-span-1 xl:col-span-3 rounded-2xl p-8 flex flex-col space-y-8"
        >
          <div className="flex items-center gap-3 border-b border-white/5 pb-6">
             <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/10 text-primary shadow-inner">
               <SettingsIcon size={20} />
             </div>
             <h3 className="text-xl font-black tracking-tight">Cấu hình</h3>
          </div>
          
          <div className="space-y-6">
             {/* Capital Input */}
             <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Vốn khởi đầu (VNĐ)</label>
                <div className="relative">
                  <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" size={16} />
                  <input 
                    type="number" 
                    value={initialCapital} 
                    onChange={(e) => setInitialCapital(Number(e.target.value))}
                    className="w-full rounded-xl bg-[#05070a] border border-[#2d333b] py-3 pl-10 pr-4 text-sm font-bold focus:border-primary focus:outline-none transition-all shadow-inner" 
                  />
                </div>
             </div>

             {/* Monthly Contribution */}
             <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Tích lũy hàng tháng (VNĐ)</label>
                <div className="relative">
                  <TrendingUp className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" size={16} />
                  <input 
                    type="number" 
                    value={monthlyContribution} 
                    onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                    className="w-full rounded-xl bg-[#05070a] border border-[#2d333b] py-3 pl-10 pr-4 text-sm font-bold focus:border-primary focus:outline-none transition-all shadow-inner" 
                  />
                </div>
             </div>

             {/* Duration Select */}
             <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Thời gian dự báo</label>
                <div className="relative">
                  <select 
                    value={years} 
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full appearance-none rounded-xl bg-[#05070a] border border-[#2d333b] p-3 text-sm font-bold focus:border-primary focus:outline-none cursor-pointer"
                  >
                    {[1, 3, 5, 10, 15, 20, 30].map(y => (
                      <option key={y} value={y}>{y} Năm</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" size={18} />
                </div>
             </div>

             {/* Scenario Selector */}
             <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Chọn kịch bản thị trường</label>
                <div className="space-y-2">
                  {[
                    { id: "conservative", label: "Thận trọng", icon: ShieldCheck, color: "text-on-secondary" },
                    { id: "balanced", label: "Cân bằng", icon: BrainCircuit, color: "text-primary" },
                    { id: "aggressive", label: "Tấn công", icon: Flame, color: "text-vibrant-red" }
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedScenario(s.id as any)}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-xl border transition-all text-sm font-bold",
                        selectedScenario === s.id 
                        ? "bg-primary/10 border-primary text-primary" 
                        : "bg-[#05070a] border-[#2d333b] text-on-surface-variant hover:text-on-surface"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <s.icon size={18} />
                        {s.label}
                      </div>
                      {selectedScenario === s.id && <div className="h-2 w-2 rounded-full bg-primary shadow-lg shadow-primary" />}
                    </button>
                  ))}
                </div>
             </div>
          </div>

          <div className="pt-4 border-t border-white/5">
            <div className="bg-surface-container-lowest border border-white/5 rounded-xl p-4 space-y-3">
               <h4 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                 <Info size={12} /> Tóm tắt kịch bản
               </h4>
               <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-on-surface-variant">Lãi suất cổ phiếu:</span>
                    <span className="text-primary">+{(scenarios[selectedScenario].stocks * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-on-surface-variant">Lãi gửi tiết kiệm:</span>
                    <span className="text-primary">+{(scenarios[selectedScenario].savings * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-on-surface-variant">Lạm phát giả định:</span>
                    <span className="text-vibrant-red">{(scenarios[selectedScenario].inflation * 100).toFixed(0)}%</span>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>

        {/* Main Display Area */}
        <div className="xl:col-span-9 space-y-8">
           {/* Top Stats */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-8 rounded-2xl flex flex-col justify-center border-l-4 border-l-primary"
              >
                 <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">Giá trị sau {years} năm</p>
                 <p className="text-3xl font-black tracking-tight mb-2">{(displayMode === 'nominal' ? finalNominal : finalReal).toLocaleString()} ₫</p>
                 <div className="flex items-center gap-2">
                    <span className="bg-primary/10 text-primary text-[10px] font-black py-1 px-2 rounded uppercase">
                      ROI: {roi.toFixed(1)}%
                    </span>
                    <span className="text-[10px] font-bold text-on-surface-variant">{(totalProfit/1e9).toFixed(1)}B VNĐ Lời</span>
                 </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-panel p-8 rounded-2xl flex flex-col justify-center"
              >
                 <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">Tỷ suất sinh lời (CAGR)</p>
                 <p className="text-3xl font-black tracking-tight mb-2">{cagr.toFixed(2)}%</p>
                 <p className="text-[10px] font-bold text-on-surface-variant flex items-center gap-1">
                   <Target size={12} /> Tăng trưởng kép hàng năm
                 </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-panel p-8 rounded-2xl flex flex-col justify-center"
              >
                 <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">Thu nhập thụ động ước tính</p>
                 <p className="text-3xl font-black tracking-tight mb-2">{(finalNominal * 0.04 / 12).toLocaleString()} ₫ <span className="text-sm text-on-surface-variant font-bold">/ thg</span></p>
                 <p className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                    <Lightbulb size={12} /> Giả định rút 4% mỗi năm
                 </p>
              </motion.div>
           </div>

           {/* Chart Section */}
           <motion.div 
             initial={{ opacity: 0, scale: 0.98 }}
             animate={{ opacity: 1, scale: 1 }}
             className="glass-panel rounded-3xl p-8 h-[500px] flex flex-col"
           >
              <div className="flex justify-between items-center mb-8">
                 <h3 className="text-xl font-black tracking-tight flex items-center gap-3">
                   <TrendingUp className="text-primary" /> Xuyên suốt quỹ thời gian
                 </h3>
                 <div className="flex gap-4">
                   <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-primary" />
                      <span className="text-[10px] font-black uppercase text-on-surface-variant">Lũy kế {displayMode === 'nominal' ? 'Danh nghĩa' : 'Thực tế'}</span>
                   </div>
                 </div>
              </div>

              <div className="flex-1 w-full relative">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={forecastData}>
                       <defs>
                          <linearGradient id="simGrad" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.4}/>
                             <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                       <XAxis dataKey="year" hide />
                       <YAxis hide domain={['auto', 'auto']} />
                       <Tooltip 
                         contentStyle={{ backgroundColor: 'var(--color-surface-container)', border: 'none', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
                         formatter={(value: any) => [`${value.toLocaleString()} ₫`, 'Giá trị']}
                         labelFormatter={(year) => `Sau ${year} Năm`}
                       />
                       <Area 
                         type="monotone" 
                         dataKey={displayMode} 
                         stroke="var(--color-primary)" 
                         fill="url(#simGrad)" 
                         strokeWidth={4} 
                         animationDuration={2000}
                       />
                    </AreaChart>
                 </ResponsiveContainer>
                 <div className="absolute bottom-0 w-full flex justify-between px-2 pt-4 border-t border-white/5 text-[10px] font-black text-on-surface-variant tracking-widest uppercase">
                    <span>Năm 0</span>
                    <span>Năm {Math.floor(years/2)}</span>
                    <span>Năm {years}</span>
                 </div>
              </div>
           </motion.div>

           {/* Asset Class Simulation Impact */}
           <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {[
                { name: "Cổ phiếu", icon: TrendingUp, impact: "Cao", desc: "Động cơ chính của sự tăng trưởng.", color: "text-primary" },
                { name: "Tiết kiệm", icon: Landmark, impact: "Thấp", desc: "Bảo toàn vốn và tạo lãi ổn định.", color: "text-on-secondary" },
                { name: "Vàng", icon: Coins, impact: "Trung bình", desc: "Lá chắn chống lại lạm phát.", color: "text-yellow-500" },
                { name: "Dự trữ USD", icon: DollarSign, impact: "Thấp", desc: "Phòng ngừa rủi ro tỷ giá.", color: "text-emerald-500" },
                { name: "Tiền mặt", icon: TrendingDown, impact: "Âm", desc: "Mất giá do lạm phát theo thời gian.", color: "text-vibrant-red" }
              ].map((asset, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="glass-panel p-6 rounded-2xl space-y-4"
                >
                   <div className={cn("h-10 w-10 flex items-center justify-center rounded-xl bg-surface-container-highest", asset.color)}>
                      <asset.icon size={20} />
                   </div>
                   <div>
                      <h4 className="text-sm font-black">{asset.name}</h4>
                      <p className={cn("text-[10px] font-black uppercase mt-1", asset.color)}>Hiệu quả: {asset.impact}</p>
                   </div>
                   <p className="text-[10px] text-on-surface-variant leading-relaxed">
                      {asset.desc}
                   </p>
                </motion.div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
