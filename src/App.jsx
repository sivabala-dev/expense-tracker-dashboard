import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Transaction from "./pages/Transaction";

function App() {
  return (
    <div>
  
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transaction />} />
      </Routes>

    </div>
  );

}

export default App;