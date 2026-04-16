import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import SummaryCards from "../components/SummaryCards";
import TransactionTable from "../components/TransactionTable";
import AddTransactionModal from "../components/AddTransactionModal";
import Chart from "../components/Chart";

function Dashboard() {
  return (
    <div className="flex">

      <Sidebar />

      <div className="w-full bg-gray-100 min-h-screen">
        
        <Topbar />

        <div className="p-6">
        
         <SummaryCards />
        
         
        </div>
         <div className="grid grid-cols-2 gap-6 mt-6 p-6 ">
                  <Chart type="pie" />
                  <Chart type="bar" />
                </div>

      </div>

    </div>
  );
}

export default Dashboard;