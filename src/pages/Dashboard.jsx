import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import SummaryCards from "../components/SummaryCards";
import TransactionTable from "../components/TransactionTable";
import AddTransactionModal from "../components/AddTransactionModal";

function Dashboard() {
  return (
    <div className="flex">

      <Sidebar />

      <div className="w-full bg-gray-100 min-h-screen">
        
        <Topbar />

        <div className="p-6">
        <AddTransactionModal />
         <SummaryCards />
         <TransactionTable />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;