import { t } from "i18next";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";

interface Expense {
  id: number;
  item: string;
  category: string;
  amount: string;
  date: string;
  status: "Paid" | "Pending";
}

export default function HomeExpense() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    item: "",
    category: "",
    amount: "",
    date: "",
    status: "Paid",
  });

  const handleAdd = () => {
    const newExpense: Expense = {
      id: Date.now(),
      ...formData,
    };
    setExpenses([...expenses, newExpense]);
    setShowModal(false);
    setFormData({
      item: "",
      category: "",
      amount: "",
      date: "",
      status: "Paid",
    });
  };

  // Filter current month expenses
  const getCurrentMonthExpenses = () => {
    const now = new Date();
    return expenses.filter((exp) => {
      const expDate = new Date(exp.date);
      return (
        expDate.getMonth() === now.getMonth() &&
        expDate.getFullYear() === now.getFullYear()
      );
    });
  };

  const monthlyExpenses = getCurrentMonthExpenses();
const {t} =useTranslation();
  return (
    <div className="p-6 bg-gray-50 dark:bg-black min-h-screen text-gray-900 dark:text-white">
      {/* Header */}
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-semibold">📊 {t("Expense.daily_expense")}</h2>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + {t("Expense.add")}
        </button>
      </div>

      {/* Expense Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="max-w-full overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="p-4 pl-12">{t("Expense.date")}</th>
                <th className="p-4 pl-12">{t("Expense.item")}</th>
                <th className="p-4 pl-12">{t("Expense.category")}</th>
                <th className="p-4 ">{t("Expense.amount")}</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((exp) => (
                <tr key={exp.id} className="border-t border-gray-200 dark:border-gray-700">
                  <td className="p-3">{exp.date}</td>
                  <td className="p-3">{exp.item}</td>
                  <td className="p-3">{exp.category}</td>
                  <td className="p-3">{exp.amount}</td>
                  <td className="p-3">
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded-full ${
                        exp.status === "Paid"
                          ? "bg-green-200 text-green-800 dark:bg-green-700 dark:text-white"
                          : "bg-yellow-200 text-yellow-800 dark:bg-yellow-600 dark:text-white"
                      }`}
                    >
                      
                    </span>
                  </td>
                </tr>
              ))}
              {expenses.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-gray-400 dark:text-gray-500">
                    {t("Expense.no")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">{t("Expense.add_new")}</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Item (e.g. Milk)"
                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                value={formData.item}
                onChange={(e) => setFormData({ ...formData, item: e.target.value })}
              />
              <input
                type="text"
                placeholder="Category (e.g. Food)"
                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
              <input
                type="number"
                placeholder="Amount (Rs)"
                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              />
              <input
                type="date"
                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
              
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded"
              >
                {t("Expense.cancel")}
              </button>
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                ➕ {t("Expense.add_btn")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recent Monthly Expenses (Last 5 Only) */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
          📅 {t("Expense.recent_month")}
        </h3>

        {monthlyExpenses.length > 0 ? (
          <ul className="space-y-2">
            {monthlyExpenses.slice(-5).reverse().map((exp) => (
              <li
                key={exp.id}
                className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-3 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800 dark:text-gray-200">{exp.item}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{exp.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-green-600 dark:text-green-400 font-semibold">
                    Rs {exp.amount}
                  </p>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      exp.status === "Paid"
                        ? "bg-green-200 text-green-800 dark:bg-green-700 dark:text-white"
                        : "bg-yellow-200 text-yellow-800 dark:bg-yellow-600 dark:text-white"
                    }`}
                  >
                    {exp.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-600 dark:text-gray-300">{t("Expense.no_recent")}</p>
              <p className="text-sm text-gray-400 dark:text-gray-500">{t("Expense.month")}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-500 dark:text-gray-400 font-semibold">Rs 0</p>
              <span className="text-xs px-2 py-1 rounded-full bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
               {t("Expense.N")}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
