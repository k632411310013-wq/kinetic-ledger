import { motion } from "motion/react";
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell 
} from "recharts";
import { ArrowUp, ArrowDown, TrendingUp, Activity, Plus } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useStore } from "../store/useStore";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const { transactions, allocation, stocks } = useStore();
  
  const recentTransactions = transactions.slice(0, 5);
  
  // Calculations
  const cashInflow = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
    
  const cashOutflow = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
    
  const netCashFlow = cashInflow - cashOutflow;
  
  const totalAssetsValue = Object.values(allocation).reduce((a, b) => a + b, 0);
  const stockValue = stocks.reduce((sum, s) => sum + (s.quantity * s.currentPrice), 0);
  
  // Dynamic allocation data for display
  const displayAllocationData = [
    { name: "Cổ phiếu", value: stockValue, color: "var(--color-primary)" },
    { name: "Tiền mặt", value: allocation.cash, color: "var(--color-secondary)" },
    { name: "Tiết kiệm", value: allocation.savings, color: "var(--color-tertiary)" },
    { name: "Vàng", value: allocation.gold, color: "#d4af37" },
    { name: "Dự trữ USD", value: allocation.usd, color: "#22c55e" },
  ];
  
  const totalDisplayValue = displayAllocationData.reduce((sum, item) => sum + item.value, 0);
  const savingsRate = cashInflow > 0 ? ((cashInflow - cashOutflow) / cashInflow) * 100 : 0;
  
  return (
    <div className="space-y-8">
      {/* Header Info */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Bảng Điều Khiển</h2>
          <p className="mt-1 text-on-surface-variant">Tổng quan tài chính cá nhân và hiệu suất danh mục đầu tư.</p>
        </div>
        <div className="flex items-center gap-3">
           <button 
             onClick={() => navigate("/add-transaction")}
             className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-xs font-black uppercase tracking-widest text-white shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all"
           >
             <Plus size={18} /> Giao dịch mới
           </button>
           <div className="hidden md:block text-right">
              <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Tổng Tài Sản Ròng</p>
              <p className="text-2xl font-black tracking-tight text-primary">{totalDisplayValue.toLocaleString("vi-VN")} ₫</p>
           </div>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Thu nhập", value: cashInflow, color: "text-emerald-400", sub: "Tháng này" },
          { label: "Chi tiêu", value: cashOutflow, color: "text-vibrant-red", sub: "Tháng này" },
          { label: "Dòng tiền ròng", value: netCashFlow, color: netCashFlow >= 0 ? "text-emerald-400" : "text-vibrant-red", sub: "Tháng này" },
          { label: "Tỷ lệ tiết kiệm", value: `${savingsRate.toFixed(1)}%`, color: "text-primary", sub: "Mục tiêu: 30%" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 rounded-2xl border border-white/5"
          >
            <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">{stat.label}</p>
            <p className={cn("text-2xl font-black mb-1", stat.color)}>
              {typeof stat.value === "number" ? stat.value.toLocaleString("vi-VN") + " ₫" : stat.value}
            </p>
            <p className="text-[10px] text-on-surface-variant font-bold">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Allocation Graph */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel col-span-1 rounded-2xl p-8 lg:col-span-8"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold flex items-center gap-3">
               <Activity className="text-primary" /> Phân Bổ Tài Sản
            </h3>
            <span className="bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">Danh mục ổn định</span>
          </div>
          
          <div className="flex h-56 items-end gap-3 px-4">
            {displayAllocationData.map((item) => {
              const percentage = (item.value / totalDisplayValue) * 100;
              return (
                <div key={item.name} className="group relative flex h-full flex-1 flex-col justify-end">
                  <div className="absolute -top-6 w-full text-center text-[10px] font-black tracking-widest text-on-surface-variant opacity-0 transition-opacity group-hover:opacity-100">
                    {percentage.toFixed(1)}%
                  </div>
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${percentage}%` }}
                    transition={{ duration: 1 }}
                    style={{ backgroundColor: item.color }}
                    className="w-full rounded-t-xl opacity-40 transition-all group-hover:opacity-80 border border-white/10"
                  />
                  <div className="mt-3 text-center text-[10px] font-black text-on-surface uppercase tracking-tighter truncate">
                     {item.name}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Recent Transactions List */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel col-span-1 rounded-2xl p-6 lg:col-span-4 flex flex-col"
        >
          <h3 className="text-lg font-bold mb-6">Biến Động Gần Đây</h3>
          <div className="flex-1 space-y-4">
             {recentTransactions.map((tx) => (
               <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group">
                  <div className="flex items-center gap-3">
                     <div className={cn(
                       "h-10 w-10 rounded-xl flex items-center justify-center text-xs",
                       tx.type === 'income' ? "bg-emerald-500/10 text-emerald-400" : "bg-vibrant-red/10 text-vibrant-red"
                     )}>
                       {tx.type === 'income' ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
                     </div>
                     <div>
                        <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{tx.description}</p>
                        <p className="text-[10px] text-on-surface-variant font-medium uppercase tracking-widest">{tx.date} | {tx.category}</p>
                     </div>
                  </div>
                  <p className={cn("text-sm font-black font-mono", tx.type === 'income' ? "text-emerald-400" : "text-on-surface")}>
                     {tx.type === 'income' ? "+" : "-"}{tx.amount.toLocaleString("vi-VN")} ₫
                  </p>
               </div>
             ))}
             {transactions.length === 0 && (
               <div className="h-full flex flex-col items-center justify-center text-on-surface-variant opacity-50 space-y-2">
                 <Activity size={40} />
                 <p className="text-xs font-bold uppercase tracking-widest">Chưa có dữ liệu</p>
               </div>
             )}
          </div>
          <button 
            onClick={() => navigate("/cash-flow")}
            className="mt-6 w-full py-3 rounded-xl border border-white/5 text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-colors"
          >
            Xem tất cả lịch sử
          </button>
        </motion.div>
      </div>

      {/* Asset Breakdown Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel overflow-hidden rounded-2xl border border-white/5"
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
           <h3 className="text-xl font-bold">Cấu Trúc Tài Sản</h3>
           <TrendingUp className="text-primary" size={20} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container/30">
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Loại tài sản</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant text-right">Giá trị thị trường</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant text-center">Tỷ trọng</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant text-right">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {displayAllocationData.map((item, i) => {
                const percentage = (item.value / totalDisplayValue) * 100;
                return (
                  <tr key={i} className="hover:bg-white/5 transition-colors cursor-pointer group">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm font-bold text-on-surface">{item.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm font-black text-right font-mono">{item.value.toLocaleString("vi-VN")} ₫</td>
                    <td className="p-4">
                       <div className="flex items-center justify-center gap-3">
                          <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden hidden sm:block">
                             <div className="h-full rounded-full" style={{ width: `${percentage}%`, backgroundColor: item.color }} />
                          </div>
                          <span className="text-xs font-bold text-on-surface-variant">{percentage.toFixed(1)}%</span>
                       </div>
                    </td>
                    <td className="p-4 text-right">
                       <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                          Tăng trưởng
                       </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
