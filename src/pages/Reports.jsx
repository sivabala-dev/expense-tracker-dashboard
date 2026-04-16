import Sidebar from "../components/Sidebar";
import Chart from "../components/Chart";
function Reports() {

    return (
         <div className="flex">
        
              <Sidebar />

            <div className="w-full bg-gray-100 min-h-screen">

                <h1 className="text-2xl font-bold  p-10 ">Reports</h1>
                <div className="grid grid-cols-2 gap-6 p-10">
                  <Chart type="pie" />
                  <Chart type="bar" />
                </div>
                
            </div>
              </div>

    );
        

}
export default Reports;