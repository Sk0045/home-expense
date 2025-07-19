import React from "react";
import { useTranslation } from "react-i18next";

export default function HomeItems() {
  const {t}= useTranslation();
  const items = [
    { id: 1, name: t("items.groceries"), icon: "🛒", amount: 12000 },
    { id: 2, name: t("items.electricity_bill"), icon: "💡", amount: 4000 },
    { id: 3, name: t("items.water_bill"), icon: "🚰", amount: 1200 },
    { id: 4, name: t("items.internet"), icon: "🌐", amount: 2500 },
    { id: 5, name: t("items.rent"), icon: "🏠", amount: 20000 },
    { id: 6, name: t("items.gas_cylinder"), icon: "🔥", amount: 1800 },
    { id: 7, name: t("items.cleaning_supplies"), icon: "🧼", amount: 1000 },
    { id: 8, name: t("items.maintenance"), icon: "🛠️", amount: 3000 },
  ];
  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg transition-all duration-300">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
        🏡 {t("items.heading")}
      </h2>
      <div className="grid md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center bg-gray-100 dark:bg-gray-800 p-4 rounded-xl"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <span className="text-lg text-gray-800 dark:text-gray-200">{item.name}</span>
            </div>
            <span className="text-md font-semibold text-gray-700 dark:text-gray-300">
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
