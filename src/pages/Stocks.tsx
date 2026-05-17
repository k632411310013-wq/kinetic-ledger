import { motion } from "motion/react";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  ComposedChart, Bar, Line, CartesianGrid, Cell
} from "recharts";
import { Search, Bell, UserCircle, ArrowDown, ArrowUp, Filter, Download, MoreVertical } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useStore } from "../store/useStore";
import { useState } from "react";

const candleData = [
  { day: "T2", open: 122, close: 128, high: 130, low: 120, status: 'up' },
  { day: "T3", open: 128, close: 125, high: 132, low: 123, status: 'down' },
  { day: "T4", open: 125, close: 122, high: 128, low: 120, status: 'down' },
  { day: "T5", open: 122, close: 130, high: 132, low: 121, status: 'up' },
  { day: "T6", open: 130, close: 125, high: 135, low: 124, status: 'down' },
];

export default function Stocks() {
  const { stocks } = useStore();
  const [selectedStock, setSelectedStock] = useState(stocks[0]);
  
  const totalStockValue = stocks.reduce((sum, s) => sum + s.quantity * s.currentPrice, 0);
  
  return (
    <div className="space-y-8">
      {/* Top Section */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 h-auto xl:h-[600px]">
        {/* TradingView-like Chart */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel col-span-1 xl:col-span-8 rounded-xl p-8 flex flex-col"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between mb-8">
            <div>
              <div className="flex items-baseline gap-3">
                <h2 className="text-4xl font-black tracking-tighter text-on-surface uppercase">{selectedStock.ticker}</h2>
                <span className="text-lg text-on-surface-variant">{selectedStock.name}</span>
                <span className="px-2 py-0.5 bg-surface-container-highest border border-white/10 rounded text-[10px] font-bold uppercase">HOSE</span>
              </div>
              <div className="mt-2 flex items-end gap-3">
                <span className="text-3xl font-bold tracking-tight">{selectedStock.currentPrice.toLocaleString("vi-VN")} VNĐ</span>
                <span className={cn(
                  "flex items-center gap-1 font-bold text-sm",
                  selectedStock.currentPrice >= selectedStock.avgPrice ? "text-emerald-400" : "text-vibrant-red"
                )}>
                  {selectedStock.currentPrice >= selectedStock.avgPrice ? <ArrowUp size={18} /> : <ArrowDown size={18} />} 
                  {Math.abs(selectedStock.currentPrice - selectedStock.avgPrice).toLocaleString("vi-VN")} ({( (selectedStock.currentPrice - selectedStock.avgPrice) / selectedStock.avgPrice * 100).toFixed(2)}%)
                </span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {['1N', '1T', '1Th', 'YTD'].map(t => (
                <button key={t} className={cn(
                  "px-4 py-1.5 rounded text-xs font-bold border transition-all",
                  t === '1T' ? "bg-primary/20 border-primary/50 text-primary" : "bg-surface-container-high border-white/5 text-on-surface-variant hover:text-on-surface"
                )}>{t}</button>
              ))}
              <div className="h-8 w-px bg-white/10 mx-1 items-center justify-center flex self-center" />
              <button className="bg-primary text-white px-6 py-1.5 rounded font-bold text-xs uppercase shadow-xl shadow-primary/20 hover:brightness-110 transition-all">Mua Thêm</button>
            </div>
          </div>

          <div className="flex-1 min-h-[300px] bg-[#05070a]/50 rounded border border-white/5 p-6 relative">
             <ResponsiveContainer width="100%" height="100%">
               <ComposedChart data={candleData}>
                 <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                 <XAxis dataKey="day" hide />
                 <YAxis hide domain={['auto', 'auto']} />
                 <Tooltip contentStyle={{ backgroundColor: 'var(--color-surface-container)', border: 'none' }} />
                 <Bar dataKey="high" fill="transparent">
                    {/* Simplified Candle implementation */}
                    {candleData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.status === 'up' ? '#10b981' : '#ff4d4d'} />
                    ))}
                 </Bar>
               </ComposedChart>
             </ResponsiveContainer>
              <div className="absolute top-1/2 left-0 w-full border-t border-dashed border-primary/30 pointer-events-none" />
          </div>
        </motion.div>

        {/* Watchlist Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel col-span-1 xl:col-span-4 rounded-xl p-6 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Danh Mục Đầu Tư</h3>
            <MoreVertical size={18} className="text-on-surface-variant" />
          </div>
          
          <div className="space-y-2 flex-1 overflow-y-auto">
            {stocks.map((ticker) => (
              <div 
                key={ticker.ticker} 
                onClick={() => setSelectedStock(ticker)}
                className={cn(
                "flex items-center justify-between p-4 rounded-lg transition-all cursor-pointer",
                ticker.ticker === selectedStock.ticker ? "bg-white/10 border border-white/20 shadow-xl" : "hover:bg-white/5 border border-transparent"
              )}>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded bg-primary/10 text-primary font-bold text-xs uppercase">
                    {ticker.ticker.slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{ticker.ticker}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{ticker.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{ticker.currentPrice.toLocaleString("vi-VN")}</p>
                  <p className={cn("text-xs font-bold", ticker.currentPrice >= ticker.avgPrice ? "text-emerald-400" : "text-vibrant-red")}>
                    {ticker.currentPrice >= ticker.avgPrice ? "+" : ""}{( ((ticker.currentPrice - ticker.avgPrice) / ticker.avgPrice * 100).toFixed(2))}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Portfolio Holdings Section */}
       <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-xl overflow-hidden"
        >
          <div className="p-8 border-b border-white/10 flex items-center justify-between bg-surface-container-high/30">
             <h3 className="text-2xl font-bold tracking-tight">Chi Tiết Sở Hữu</h3>
             <div className="flex gap-2">
               <button className="flex items-center gap-2 rounded-lg border border-[#2d333b] bg-[#05070a] px-4 py-2 text-xs font-bold transition-all hover:border-primary">
                 <Filter size={14} /> Lọc
               </button>
               <button className="flex items-center gap-2 rounded-lg border border-[#2d333b] bg-[#05070a] px-4 py-2 text-xs font-bold transition-all hover:border-primary">
                 <Download size={14} /> Xuất
               </button>
             </div>
          </div>
          
          <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container/50 border-b border-white/10">
                     {['Tài sản', 'Số lượng', 'Giá mua TB', 'Giá hiện tại', 'Lãi/Lỗ tạm tính', 'Tỷ trọng', 'Hành động'].map(h => (
                       <th key={h} className={cn(
                        "p-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant",
                        h !== 'Tài sản' && h !== 'Hành động' && "text-right",
                        h === 'Hành động' && "text-center"
                       )}>{h}</th>
                     ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                   {stocks.map((item) => {
                     const pnl = (item.currentPrice - item.avgPrice) * item.quantity;
                     const pnlPerc = ((item.currentPrice - item.avgPrice) / item.avgPrice) * 100;
                     const weight = (item.quantity * item.currentPrice / totalStockValue) * 100;
                     
                     return (
                       <tr key={item.ticker} className="hover:bg-white/5 transition-colors group cursor-pointer" onClick={() => setSelectedStock(item)}>
                          <td className="p-4">
                             <div className="flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-primary" />
                                <div>
                                  <p className="text-sm font-bold">{item.ticker}</p>
                                  <p className="text-[10px] font-bold text-on-surface-variant">{item.name}</p>
                                </div>
                             </div>
                          </td>
                          <td className="p-4 text-right text-sm font-bold font-mono">{item.quantity.toLocaleString("vi-VN")}</td>
                          <td className="p-4 text-right text-sm text-on-surface-variant font-mono">{item.avgPrice.toLocaleString("vi-VN")} ₫</td>
                          <td className="p-4 text-right text-sm font-bold font-mono">{item.currentPrice.toLocaleString("vi-VN")} ₫</td>
                          <td className="p-4 text-right">
                             <p className={cn("text-sm font-bold", pnl >= 0 ? "text-emerald-400" : "text-vibrant-red")}>{pnl >= 0 ? "+" : ""}{pnl.toLocaleString("vi-VN")} ₫</p>
                             <p className={cn("text-[10px] font-bold", pnl >= 0 ? "text-emerald-400/70" : "text-vibrant-red/70")}>{pnlPerc >= 0 ? "+" : ""}{pnlPerc.toFixed(2)}%</p>
                          </td>
                          <td className="p-4">
                             <div className="flex items-center justify-end gap-3">
                                <span className="text-xs font-bold">{weight.toFixed(1)}%</span>
                                <div className="w-12 h-1.5 bg-surface-container rounded-full overflow-hidden">
                                   <div className="h-full bg-primary" style={{ width: `${weight}%` }} />
                                </div>
                             </div>
                          </td>
                          <td className="p-4 text-center">
                             <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-on-surface-variant hover:text-on-surface">
                                <MoreVertical size={16} />
                             </button>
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
