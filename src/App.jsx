import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Transaction from "./pages/Transaction";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
function App() {
  return (
    <div>
  
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transaction />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>

    </div>
  );

}

export default App;