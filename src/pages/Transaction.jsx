import TransactionTable from "../components/TransactionTable";
import Sidebar from "../components/Sidebar";
import AddTransactionModal from "../components/AddTransactionModal";
function Transaction() {
    return (
        <div className="flex">

            <Sidebar />
            <div className="w-full bg-gray-100 min-h-screen">
                
            <div className="p-6">
                <div className="flex justify-between items-center mb-2 p-4">
                  <h1 className="text-2xl font-bold">Transactions</h1>
                     <AddTransactionModal />
                </div>
                    <TransactionTable />
                </div>
                </div>
        </div>
    );
       
}
export default Transaction;