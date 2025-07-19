import { useState } from "react";
import { useTranslation } from "react-i18next";

interface DebtEntry {
  id: number;
  name: string;
  amount: number;
  type: "Sent" | "Received";
  date: string; // "YYYY-MM-DD"
}

export default function Debt() {
  const [debts, setDebts] = useState<DebtEntry[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    type: "Sent",
    date: "",
  });

  const handleAdd = () => {
    if (!formData.name || !formData.amount || !formData.date) return;

    const newEntry: DebtEntry = {
      id: Date.now(),
      name: formData.name,
      amount: parseFloat(formData.amount),
      type: formData.type as "Sent" | "Received",
      date: formData.date,
    };

    setDebts([...debts, newEntry]);
    setModalOpen(false);
    setFormData({ name: "", amount: "", type: "Sent", date: "" });
  };

  const groupedByMonth = debts.reduce((acc, entry) => {
    const month = new Date(entry.date).toLocaleString("default", { month: "long", year: "numeric" });
    acc[month] = acc[month] || [];
    acc[month].push(entry);
    return acc;
  }, {} as Record<string, DebtEntry[]>);
const {t}= useTranslation();
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">💸 {t("Debt.debt")}</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          ➕ {t("Debt.add")}
        </button>
      </div>

      {/* Monthly Debt Tables */}
      {Object.entries(groupedByMonth).map(([month, entries]) => (
        <div key={month} className="mb-8">
          <h2 className="text-xl font-semibold mb-3">{month}</h2>
          <div className="overflow-x-auto">
            <table className="w-full table-auto bg-white dark:bg-gray-900 rounded-lg shadow">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="text-left px-4 py-2"></th>
                  <th className="text-left px-4 py-2"></th>
                  <th className="text-left px-4 py-2">Type</th>
                  <th className="text-left px-4 py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id} className="border-t border-gray-200 dark:border-gray-700">
                    <td className="px-4 py-2">{entry.name}</td>
                    <td className="px-4 py-2">Rs {entry.amount}</td>
                    <td
                      className={`px-4 py-2 font-medium ${
                        entry.type === "Sent" ? "text-red-500" : "text-green-600"
                      }`}
                    >
                      {entry.type}
                    </td>
                    <td className="px-4 py-2">{entry.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* ✅ History Table */}
      <div className="mt-12">
        <h3 className="text-xl font-bold mb-4">🧾 Full Debt History</h3>
        <div className="overflow-x-auto">
          <table className="w-full table-auto bg-white dark:bg-gray-900 rounded-lg shadow">
            <thead className="bg-gray-100 dark:bg-gray-800">
              <tr>
                <th className="text-left px-4 py-2">Name</th>
                <th className="text-left px-4 py-2">Amount</th>
                <th className="text-left px-4 py-2">Type</th>
                <th className="text-left px-4 py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {[...debts]
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map((entry) => (
                  <tr key={entry.id} className="border-t border-gray-200 dark:border-gray-700">
                    <td className="px-4 py-2">{entry.name}</td>
                    <td className="px-4 py-2">Rs {entry.amount}</td>
                    <td
                      className={`px-4 py-2 font-semibold ${
                        entry.type === "Sent" ? "text-red-500" : "text-green-600"
                      }`}
                    >
                      {entry.type}
                    </td>
                    <td className="px-4 py-2">{entry.date}</td>
                  </tr>
                ))}
              {debts.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-gray-500">
                    No history available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4">Add New Debt</h2>
            <input
              className="w-full mb-3 p-2 border rounded"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              className="w-full mb-3 p-2 border rounded"
              placeholder="Amount"
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            />
            <select
              className="w-full mb-3 p-2 border rounded"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="Sent">Sent</option>
              <option value="Received">Received</option>
            </select>
            <input
              className="w-full mb-3 p-2 border rounded"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded">
                Cancel
              </button>
              <button onClick={handleAdd} className="px-4 py-2 bg-blue-600 text-white rounded">
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
