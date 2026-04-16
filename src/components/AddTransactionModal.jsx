import { useState } from "react";

function AddTransactionModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Button */}
      <button
        onClick={() => setOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        + Add Transaction
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">

          <div className="bg-white p-6 rounded-xl w-96">
            <h2 className="text-xl font-semibold mb-4">
              Add Transaction
            </h2>

            <input
              type="text"
              placeholder="Title"
              className="w-full border p-2 mb-3 rounded"
            />

            <input
              type="number"
              placeholder="Amount"
              className="w-full border p-2 mb-3 rounded"
            />

            <select className="w-full border p-2 mb-4 rounded">
              <option>Income</option>
              <option>Expense</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>

              <button className="px-4 py-2 bg-green-600 text-white rounded">
                Add
              </button>
            </div>

          </div>

        </div>
      )}
    </>
  );
}

export default AddTransactionModal;