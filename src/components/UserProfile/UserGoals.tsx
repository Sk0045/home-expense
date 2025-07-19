import React, { useState } from "react";
import { useTranslation } from "react-i18next";

interface Goal {
  id: number;
  title: string;
  status: "Pending" | "Completed";
}

export default function UserGoals() {
  const [currentMoney, setCurrentMoney] = useState("");
  const [targetMoney, setTargetMoney] = useState("");
  const [goals, setGoals] = useState<Goal[]>([]);
  const [goalInput, setGoalInput] = useState("");

  const addGoal = () => {
    if (goalInput.trim() === "") return;
    const newGoal: Goal = {
      id: Date.now(),
      title: goalInput,
      status: "Pending",
    };
    setGoals([...goals, newGoal]);
    setGoalInput("");
  };

  const toggleGoalStatus = (id: number) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === id ? { ...g, status: g.status === "Pending" ? "Completed" : "Pending" } : g
      )
    );
  };
const {t}=useTranslation();
  return (
    <div className="mt-10 p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">🎯{t("edit_goals.user_goal")}</h2>

      {/* Money Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="text-gray-600 dark:text-gray-300">{t("edit_goals.current_money")}:</label>
          <input
            type="number"
            className="w-full p-2 mt-1 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
            value={currentMoney}
            onChange={(e) => setCurrentMoney(e.target.value)}
            placeholder="e.g. 5000"
          />
        </div>
        <div>
          <label className="text-gray-600 dark:text-gray-300">{t("edit_goals.money_target")}:</label>
          <input
            type="number"
            className="w-full p-2 mt-1 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
            value={targetMoney}
            onChange={(e) => setTargetMoney(e.target.value)}
            placeholder="e.g. 10000"
          />
        </div>
      </div>

      {/* Goal Input */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="flex-1 p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          placeholder="Add a new goal (e.g. Buy washing machine)"
          value={goalInput}
          onChange={(e) => setGoalInput(e.target.value)}
        />
        <button
          onClick={addGoal}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + {t("edit_goals.add")}
        </button>
      </div>

      {/* Goals List */}
      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-700 dark:text-gray-200">{t("edit_goals.other_goal")}</h3>
        {goals.length > 0 ? (
          <ul className="space-y-2">
            {goals.map((goal) => (
              <li
                key={goal.id}
                className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-3 rounded-lg"
              >
                <span className={`flex-1 ${goal.status === "Completed" ? "line-through text-gray-500 dark:text-gray-400" : ""}`}>
                  {goal.title}
                </span>
                <button
                  onClick={() => toggleGoalStatus(goal.id)}
                  className={`px-2 py-1 rounded text-xs ${
                    goal.status === "Completed"
                      ? "bg-green-600 text-white"
                      : "bg-yellow-400 text-black"
                  }`}
                >
                  {goal.status}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 dark:text-gray-500">{t("edit_goals.no_goal")}.</p>
        )}
      </div>

      {/* Summary Section */}
      <div className="mt-6 bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          💰 <strong>{t("edit_goals.current")}:</strong> Rs {currentMoney || "0"} / 🎯 <strong>{t("edit_goals.target")}:</strong> Rs {targetMoney || "0"}
        </p>
      </div>
    </div>
  );
}
