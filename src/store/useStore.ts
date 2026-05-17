import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Transaction, StockHolding, PortfolioAllocation, SavingGoal } from "../types";

interface AppState {
  transactions: Transaction[];
  stocks: StockHolding[];
  allocation: PortfolioAllocation;
  goals: SavingGoal[];
  
  // Actions
  addTransaction: (tx: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  updateStock: (ticker: string, updates: Partial<StockHolding>) => void;
  updateAllocation: (updates: Partial<PortfolioAllocation>) => void;
  
  // Derived (though Zustand doesn't have a direct 'getters' system like Vuex, 
  // we can export helper functions or just select them in components)
}

const initialTransactions: Transaction[] = [
  { id: "1", date: "2024-05-15", description: "Lương tháng 5", category: "Lương", type: "income", amount: 150000000, paymentMethod: "Ngân hàng" },
  { id: "2", date: "2024-05-14", description: "Thuê nhà Vinhomes", category: "Nhà ở", type: "expense", amount: 25000000, paymentMethod: "Ngân hàng" },
  { id: "3", date: "2024-05-12", description: "Ăn tối Haidilao", category: "Ăn uống", type: "expense", amount: 2500000, paymentMethod: "Ví điện tử" },
  { id: "4", date: "2024-05-10", description: "Cổ tức FPT", category: "Đầu tư", type: "income", amount: 15000000, paymentMethod: "Ngân hàng" },
  { id: "5", date: "2024-05-08", description: "Grap chuyển đồ", category: "Di chuyển", type: "expense", amount: 500000, paymentMethod: "Ví điện tử" },
];

const initialStocks: StockHolding[] = [
  { ticker: "FPT", name: "FPT Corp", quantity: 27888, avgPrice: 135000, currentPrice: 125500, expectedGrowth: 0.15 },
  { ticker: "MWG", name: "Thế Giới Di Động", quantity: 56089, avgPrice: 60000, currentPrice: 62400, expectedGrowth: 0.12 },
  { ticker: "VCB", name: "Vietcombank", quantity: 37878, avgPrice: 85200, currentPrice: 92400, expectedGrowth: 0.10 },
  { ticker: "HPG", name: "Hòa Phát", quantity: 115894, avgPrice: 25500, currentPrice: 30200, expectedGrowth: 0.14 },
  { ticker: "VNM", name: "Vinamilk", quantity: 50946, avgPrice: 70000, currentPrice: 68700, expectedGrowth: 0.08 },
];

const initialGoals: SavingGoal[] = [
  { id: "1", label: "Quỹ khẩn cấp", current: 462500000, target: 625000000, progress: 74, status: "Đúng lộ trình", icon: "HeartPulse", deadline: "Thg 12 2024", color: "primary", glow: true },
  { id: "2", label: "Mua xe mới", current: 205000000, target: 875000000, progress: 23, status: "Tạm dừng", icon: "Car", deadline: "Thg 3 2025", color: "secondary" },
  { id: "3", label: "Đặt cọc mua nhà", current: 2125000000, target: 3000000000, progress: 70, status: "Tăng tốc", icon: "Home", deadline: "Thg 9 2025", color: "primary", glow: true },
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      transactions: initialTransactions,
      stocks: initialStocks,
      allocation: {
        stocks: 17500000000,
        savings: 3500000000,
        cash: 7000000000,
        gold: 3500000000,
        usd: 3500000000,
      },
      goals: initialGoals,
      
      addTransaction: (newTx) => set((state) => ({
        transactions: [
          { ...newTx, id: Math.random().toString(36).substr(2, 9) },
          ...state.transactions
        ]
      })),
      
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter(t => t.id !== id)
      })),
      
      updateStock: (ticker, updates) => set((state) => ({
        stocks: state.stocks.map(s => s.ticker === ticker ? { ...s, ...updates } : s)
      })),
      
      updateAllocation: (updates) => set((state) => ({
        allocation: { ...state.allocation, ...updates }
      })),
    }),
    {
      name: "fintech-dashboard-storage",
    }
  )
);
