/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import CashFlow from "./pages/CashFlow";
import Stocks from "./pages/Stocks";
import Simulation from "./pages/Simulation";
import Savings from "./pages/Savings";
import Analytics from "./pages/Analytics";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import PortfolioDetails from "./pages/PortfolioDetails";
import ScenarioAnalysis from "./pages/ScenarioAnalysis";
import FutureForecast from "./pages/FutureForecast";
import AddTransaction from "./pages/AddTransaction";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/cash-flow" element={<CashFlow />} />
          <Route path="/add-transaction" element={<AddTransaction />} />
          <Route path="/portfolio" element={<PortfolioDetails />} />
          <Route path="/scenario" element={<ScenarioAnalysis />} />
          <Route path="/stocks" element={<Stocks />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/forecast" element={<FutureForecast />} />
          <Route path="/savings" element={<Savings />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}




