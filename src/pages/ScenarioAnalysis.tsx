import React from "react";
import { motion } from "motion/react";
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { 
  Building, Wallet, ShieldCheck, Flame, Info, AlertTriangle
} from "lucide-react";
import { cn } from "@/src/lib/utils";

const scenarioData = [
  { name: 'Thận trọng', stocks: 6, gold: 3, savings: 5, total: 4.5 },
  { name: 'Cân bằng', stocks: 12, gold: 5, savings: 6, total: 8.5 },
  { name: 'Tấn công', stocks: 22, gold: 8, savings: 7, total: 15.5 },
];

export default function ScenarioAnalysis() {
  return (
    <div className="space-y-8 pb-24">
      <div>
        <h2 className="text-4xl font-black tracking-tight text-on-surface">Phân Tích Kịch Bản</h2>
        <p className="mt-2 text-on-surface-variant max-w-2xl text-lg">So sánh chiến lược đầu tư dựa trên điều kiện vĩ mô.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { id: 'conservative', label: 'Thận trọng', icon: ShieldCheck, color: 'text-emerald-400', growth: '+4.5%', risk: 'Thấp' },
          { id: 'balanced', label: 'Cân bằng', icon: Building, color: 'text-primary', growth: '+8.5%', risk: 'Trung bình' },
          { id: 'aggressive', label: 'Tấn công', icon: Flame, color: 'text-vibrant-red', growth: '+15.5%', risk: 'Cao' }
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-panel p-8 rounded-3xl flex flex-col space-y-6">
             <div className="flex justify-between items-start">
                <div className={cn("h-12 w-12 flex items-center justify-center rounded-2xl bg-surface-container-highest", s.color)}>
                  <s.icon size={24} />
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Lợi nhuận mục tiêu</p>
                   <p className={cn("text-3xl font-black", s.color)}>{s.growth}</p>
                </div>
             </div>
             <div>
                <h4 className="text-xl font-black">{s.label}</h4>
                <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">Chiến lược tối ưu cho giai đoạn thị trường {s.label.toLowerCase()}.</p>
             </div>
             <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-black uppercase text-on-surface-variant tracking-widest">
                <span>Rủi ro: <span className={s.color}>{s.risk}</span></span>
             </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel p-8 rounded-3xl">
        <h3 className="text-xl font-black mb-8">Lợi nhuận kỳ vọng theo tài sản (%)</h3>
        <div className="h-[400px]">
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={scenarioData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--color-on-surface-variant)', fontSize: 12, fontWeight: 700 }} />
                <YAxis hide />
                <Tooltip contentStyle={{ backgroundColor: 'var(--color-surface-container)', border: 'none', borderRadius: '12px' }} />
                <Legend iconType="circle" />
                <Bar dataKey="stocks" fill="var(--color-primary)" radius={[4, 4, 0, 0]} barSize={40} name="Cổ phiếu" />
                <Bar dataKey="savings" fill="var(--color-tertiary)" radius={[4, 4, 0, 0]} barSize={40} name="Tiết kiệm" />
                <Bar dataKey="gold" fill="#d4af37" radius={[4, 4, 0, 0]} barSize={40} name="Vàng" />
             </BarChart>
           </ResponsiveContainer>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="glass-panel p-8 rounded-3xl space-y-4">
            <h3 className="text-xl font-black flex items-center gap-2"><AlertTriangle className="text-vibrant-red" size={20} /> Lưu ý rủi ro</h3>
            <p className="text-sm text-on-surface-variant italic">Hiệu suất trong quá khứ không đảm bảo kết quả tương lai.</p>
         </div>
         <div className="glass-panel p-8 rounded-3xl space-y-4 bg-primary/5 border-primary/10">
            <h3 className="text-xl font-black flex items-center gap-2"><Info className="text-primary" size={20} /> Lời khuyên hệ thống</h3>
            <p className="text-sm text-on-surface-variant">Dựa trên dữ liệu, kịch bản **Cân bằng** là lựa chọn an toàn nhất hiện nay.</p>
         </div>
      </div>
    </div>
  );
}
