import TransactionTable from "../components/TransactionTable";
import Sidebar from "../components/Sidebar";
function Transaction() {
    return (
        <div className="flex">

            <Sidebar />
            <div className="w-full bg-gray-100 min-h-screen">
                <h1 className="text-2xl font-bold p-4 bg-white shadow font-semibold">
                    Transactions
                </h1>
                <div className="p-6">
                    
                    <TransactionTable />
                </div>
                </div>
        </div>
    );
       
}
export default Transaction;