import React from "react";
import { motion } from "motion/react";
import { TrendingUp, Target, Calendar, ArrowRight, Wallet, Activity, Zap, ShieldCheck } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useStore } from "../store/useStore";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
  { year: '2024', value: 35 },
  { year: '2025', value: 38 },
  { year: '2026', value: 42 },
  { year: '2027', value: 48 },
  { year: '2028', value: 55 },
  { year: '2029', value: 65 },
];

export default function FutureForecast() {
  const { allocation, stocks } = useStore();
  
  const stockValue = stocks.reduce((sum, s) => sum + (s.quantity * s.currentPrice), 0);
  const totalValue = Object.values(allocation).reduce((a, b) => a + b, 0) - allocation.stocks + stockValue;
  
  const targetFreedom = 100000000000; // 100 Billion
  const freedomProgress = (totalValue / targetFreedom * 100).toFixed(1);

  return (
    <div className="space-y-8 pb-24">
      <div>
        <h2 className="text-4xl font-black tracking-tight text-on-surface">Dự Báo Tài Chính</h2>
        <p className="mt-2 text-on-surface-variant max-w-2xl text-lg">Tầm nhìn dài hạn về sự phát triển tài sản cá nhân.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel col-span-1 lg:col-span-2 rounded-3xl p-8">
           <div className="flex justify-between items-center mb-10">
              <h3 className="text-xl font-black tracking-tight">Kế hoạch tích lũy 5 năm (Tỷ VNĐ)</h3>
              <div className="text-primary text-[10px] font-black uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-lg">Mục tiêu: 100 Tỷ</div>
           </div>
           <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={data}>
                    <defs>
                       <linearGradient id="forecastG" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: 'var(--color-on-surface-variant)', fontSize: 12, fontWeight: 700 }} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--color-surface-container)', border: 'none', borderRadius: '12px' }} />
                    <Area type="monotone" dataKey="value" stroke="var(--color-primary)" fill="url(#forecastG)" strokeWidth={3} />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </motion.div>

        <div className="space-y-6">
           {[
             { label: 'Tự do tài chính', value: `${freedomProgress}%`, icon: Target, color: 'text-primary' },
             { label: 'Quỹ hưu trí', value: (totalValue * 0.8).toLocaleString("vi-VN") + " ₫", icon: ShieldCheck, color: 'text-emerald-400' },
             { label: 'Tăng trưởng hàng năm', value: '+12.5%', icon: TrendingUp, color: 'text-primary' }
           ].map((item, i) => (
             <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-panel p-6 rounded-2xl flex items-center gap-4">
                <div className={cn("h-12 w-12 flex items-center justify-center rounded-xl bg-surface-container-highest", item.color)}>
                  <item.icon size={24} />
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{item.label}</p>
                   <p className="text-2xl font-black">{item.value}</p>
                </div>
             </motion.div>
           ))}
           
           <div className="glass-panel p-8 rounded-3xl bg-primary/5">
              <h4 className="text-sm font-black mb-4">Hành động tiếp theo</h4>
              <div className="space-y-3">
                 <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl text-xs font-bold transition-all hover:bg-white/10 cursor-pointer">
                    <Zap size={14} className="text-primary" /> Tăng tỷ lệ tiết kiệm lên 25%
                 </div>
                 <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl text-xs font-bold transition-all hover:bg-white/10 cursor-pointer">
                    <Activity size={14} className="text-primary" /> Tái cân bằng danh mục Quý 3
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
