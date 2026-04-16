import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function Settings() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full min-h-screen bg-gray-100 dark:bg-gray-900">
       

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6 dark:text-white">
            Settings
          </h1>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <h2 className="mb-4 text-lg dark:text-white">
              Theme Settings
            </h2>

            <button
              onClick={toggleTheme}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              {dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;