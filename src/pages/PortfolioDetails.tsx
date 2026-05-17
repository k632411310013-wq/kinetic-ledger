import React from "react";
import { motion } from "motion/react";
import { 
  Building, Wallet, PiggyBank, Coins, DollarSign, TrendingUp, 
  ArrowUpRight, ArrowDownRight, PieChart as PieIcon, ShieldCheck, 
  Zap, ArrowRight, Download, Filter, Activity
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";

const performanceHistory = [
  { month: "T1", value: 31000000000 },
  { month: "T2", value: 32500000000 },
  { month: "T3", value: 31800000000 },
  { month: "T4", value: 34200000000 },
  { month: "T5", value: 35000000000 },
];

const allocationData = [
  { name: "Cổ phiếu", value: 50, color: "var(--color-primary)", description: "Danh mục 5 mã cổ phiếu VN50 cân bằng." },
  { name: "Tiền mặt", value: 20, color: "var(--color-secondary)", description: "Thanh khoản sẵn sàng cho cơ hội mới." },
  { name: "Tiết kiệm", value: 10, color: "var(--color-tertiary)", description: "Gửi tiết kiệm ngân hàng lãi suất cố định." },
  { name: "Vàng", value: 10, color: "#d4af37", description: "Vàng miếng SJC bảo an tài sản." },
  { name: "Dự trữ USD", value: 10, color: "#22c55e", description: "Dự trữ ngoại tệ phòng ngừa tỷ giá." },
];

const stockBreakdown = [
  { id: "FPT", name: "FPT Corp", weight: 10 },
  { id: "MWG", name: "Thế Giới Di Động", weight: 10 },
  { id: "VCB", name: "Vietcombank", weight: 10 },
  { id: "HPG", name: "Hòa Phát", weight: 10 },
  { id: "VNM", name: "Vinamilk", weight: 10 },
];

import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

export default function PortfolioDetails() {
  const navigate = useNavigate();
  const { allocation, stocks } = useStore();

  const stockValue = stocks.reduce((sum, s) => sum + (s.quantity * s.currentPrice), 0);
  const totalValue = Object.values(allocation).reduce((a, b) => a + b, 0) - allocation.stocks + stockValue;

  const displayAllocationData = [
    { name: "Cổ phiếu", value: Math.round((stockValue / totalValue) * 100), color: "var(--color-primary)", description: "Danh mục 5 mã cổ phiếu VN50 cân bằng." },
    { name: "Tiền mặt", value: Math.round((allocation.cash / totalValue) * 100), color: "var(--color-secondary)", description: "Thanh khoản sẵn sàng cho cơ hội mới." },
    { name: "Tiết kiệm", value: Math.round((allocation.savings / totalValue) * 100), color: "var(--color-tertiary)", description: "Gửi tiết kiệm ngân hàng lãi suất cố định." },
    { name: "Vàng", value: Math.round((allocation.gold / totalValue) * 100), color: "#d4af37", description: "Vàng miếng SJC bảo an tài sản." },
    { name: "Dự trữ USD", value: Math.round((allocation.usd / totalValue) * 100), color: "#22c55e", description: "Dự trữ ngoại tệ phòng ngừa tỷ giá." },
  ];

  return (
    <div className="space-y-8 pb-24">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-on-surface">Chi Tiết Danh Mục</h2>
          <p className="text-on-surface-variant text-lg">Phân tích chuyên sâu về phân bổ và hiệu suất tài sản.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-xl border border-white/5 bg-surface-container px-6 py-3 text-xs font-black uppercase tracking-widest text-on-surface-variant transition-all hover:bg-surface-container-high hover:text-on-surface">
            <Filter size={16} /> Lọc dữ liệu
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-xs font-black uppercase tracking-widest text-white shadow-xl shadow-primary/20 transition-all hover:brightness-110 active:scale-95">
            <Download size={16} /> Xuất báo cáo
          </button>
        </div>
      </div>

      {/* Main Allocation Overview */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Chart Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel col-span-1 lg:col-span-5 rounded-3xl p-8 flex flex-col"
        >
          <div className="flex items-center gap-3 mb-8">
             <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/10 text-primary">
                <PieIcon size={20} />
             </div>
             <h3 className="text-xl font-black tracking-tight">Phân bộ hiện tại</h3>
          </div>
          
          <div className="flex-1 min-h-[350px] relative mt-4">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={displayAllocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={140}
                    paddingAngle={5}
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                    onClick={(data) => {
                      if (data.name === "Cổ phiếu") navigate("/stocks");
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    {displayAllocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--color-surface-container)', border: 'none', borderRadius: '12px' }}
                    itemStyle={{ color: 'var(--color-on-surface)' }}
                    formatter={(value: any) => [`${value}%`, 'Phân bổ']}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    iconType="circle"
                    formatter={(value) => <span className="text-[10px] font-black uppercase text-on-surface-variant">{value}</span>}
                  />
                </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-4xl font-black tracking-tighter">100%</span>
                <span className="text-[10px] font-black uppercase text-on-surface-variant tracking-widest">Tài sản</span>
             </div>
          </div>
        </motion.div>

        {/* Assets Cards Column */}
        <div className="col-span-1 lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {displayAllocationData.map((asset, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.1 }}
                 className="glass-panel p-6 rounded-2xl flex flex-col justify-between hover:bg-surface-container-high transition-all group"
               >
                  <div className="flex justify-between items-start">
                     <div className="flex items-center gap-3">
                        <div className={cn("h-10 w-10 flex items-center justify-center rounded-xl bg-surface-container-highest border border-white/5")}>
                           {asset.name === "Cổ phiếu" && <Building size={20} className="text-primary" />}
                           {asset.name === "Tiền mặt" && <Wallet size={20} className="text-secondary" />}
                           {asset.name === "Tiết kiệm" && <PiggyBank size={20} className="text-tertiary" />}
                           {asset.name === "Vàng" && <Coins size={20} className="text-yellow-500" />}
                           {asset.name === "Dự trữ USD" && <DollarSign size={20} className="text-emerald-500" />}
                        </div>
                        <div>
                           <h4 className="text-xs font-black uppercase tracking-widest text-on-surface-variant">{asset.name}</h4>
                           <p className="text-lg font-black tracking-tight">{asset.value}% Phân bổ</p>
                        </div>
                     </div>
                     <span className="bg-primary/10 text-primary text-[10px] font-black py-1 px-2 rounded uppercase border border-primary/20 shadow-lg shadow-primary/5">Cân bằng</span>
                  </div>
                  
                  <div className="mt-8 pt-4 border-t border-white/5">
                     <p className="text-[10px] text-on-surface-variant font-bold leading-relaxed mb-4">
                        {asset.description}
                     </p>
                     <div className="flex items-baseline justify-between">
                        <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Giá trị quy đổi</span>
                        <span className="text-sm font-black">{(totalValue * asset.value / 100).toLocaleString("vi-VN")} ₫</span>
                     </div>
                  </div>
               </motion.div>
             ))}
          </div>

          {/* Diversification Insight */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-8 rounded-2xl border-l-4 border-l-emerald-500 bg-emerald-500/5"
          >
             <div className="flex items-start gap-4">
                <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                   <ShieldCheck size={24} />
                </div>
                <div>
                   <h3 className="text-xl font-black mb-1">Danh mục đa dạng hóa tốt</h3>
                   <p className="text-sm text-on-surface-variant leading-relaxed">
                      Bạn đã phân bổ tài sản qua 5 lớp chính với tỷ lệ cân bằng (Vốn chủ sở hữu 50%, Tài sản an toàn/Thanh khoản 50%). 
                      Điều này giúp giảm thiểu rủi ro hệ thống và đảm bảo thanh khoản khi thị trường biến động.
                   </p>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Performance History Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel col-span-1 lg:col-span-12 rounded-3xl p-8"
        >
          <div className="flex justify-between items-center mb-8">
             <h3 className="text-xl font-black tracking-tight flex items-center gap-3">
                <Activity className="text-primary" /> Hiệu suất Portfolio (6 tháng)
             </h3>
             <div className="flex gap-4">
                <div className="text-right">
                   <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Lợi nhuận ròng</p>
                   <p className="text-lg font-black text-emerald-400">+12.9%</p>
                </div>
             </div>
          </div>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceHistory}>
                   <defs>
                      <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                         <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                      </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                   <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--color-on-surface-variant)', fontSize: 12, fontWeight: 700 }} />
                   <YAxis hide domain={['auto', 'auto']} />
                   <Tooltip 
                     contentStyle={{ backgroundColor: 'var(--color-surface-container)', border: 'none', borderRadius: '12px' }}
                     formatter={(value: any) => [`${value.toLocaleString("vi-VN")} ₫`, 'Giá trị']}
                   />
                   <Area type="monotone" dataKey="value" stroke="var(--color-primary)" fill="url(#colorPerf)" strokeWidth={3} />
                </AreaChart>
             </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Stock Sub-allocation Details */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl overflow-hidden"
      >
         <div className="p-8 border-b border-white/5 bg-surface-container-high/30 flex items-center justify-between">
            <div>
               <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
                  <Zap className="text-primary" size={24} /> Phân bổ chi tiết Cổ phiếu
               </h3>
               <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mt-1">Định dạng Equal-weight | 10% mỗi mã</p>
            </div>
            <button className="text-primary text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:underline">
               Xem bảng giá <ArrowRight size={16} />
            </button>
         </div>
         
         <div className="p-8 grid grid-cols-1 md:grid-cols-5 gap-6">
            {stockBreakdown.map((stock, idx) => (
              <div key={stock.id} className="space-y-4">
                 <div className="flex justify-between items-end">
                    <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary text-white font-black shadow-lg shadow-primary/20">
                       {stock.id.slice(0, 2)}
                    </div>
                    <span className="text-2xl font-black text-on-surface">10%</span>
                 </div>
                 <div>
                    <h4 className="text-sm font-black">{stock.id}</h4>
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{stock.name}</p>
                 </div>
                 <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '100%' }} />
                 </div>
                 <div className="flex items-center gap-2">
                    <ArrowUpRight size={14} className="text-emerald-400" />
                    <span className="text-[10px] font-black text-emerald-400 uppercase">Tăng trưởng ổn định</span>
                 </div>
              </div>
            ))}
         </div>
      </motion.div>
    </div>
  );
}
