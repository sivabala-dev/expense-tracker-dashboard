function Sidebar(){
    return(
        <div className="w-64 h-screen bg-gray-900 text-white ">
            <h1 className="text-2xl font-bold p-5 border-b border-gray-700">Expense Tracker</h1>
            <ul className="p-4 space-y-10 text-xl">
                <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">🏠 Dashboard</li>
                <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">📊 Transactions</li>
                <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">📈 Reports</li>
                <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">⚙️ Settings</li>
            </ul>
        </div>
    );


}
export default Sidebar;