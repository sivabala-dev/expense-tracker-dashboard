import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white">
      <h1 className="text-2xl font-bold p-5 border-b border-gray-700">
        Expense Tracker
      </h1>

      <ul className="p-4 space-y-10 text-xl"> {/* 👈 reduce gap also */}
        
        <li>
          <Link
            to="/"
            className="block hover:bg-gray-700 p-2 rounded cursor-pointer"
          >
            🏠 Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/transactions"
            className="block hover:bg-gray-700 p-2 rounded cursor-pointer"
          >
            📊 Transactions
          </Link>
        </li>

        <li>
          <Link
            to="/reports"
            className="block hover:bg-gray-700 p-2 rounded cursor-pointer"
          >
            📈 Reports
          </Link>
        </li>

        <li>
          <Link
            to="/settings"
            className="block hover:bg-gray-700 p-2 rounded cursor-pointer"
          >
            ⚙️ Settings
          </Link>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;