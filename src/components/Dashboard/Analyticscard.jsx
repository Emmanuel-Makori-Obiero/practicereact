import React from "react";

export const AnalyticsCard = ({ title, number }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 flex flex-col gap-2">
      <h2 className="text-slate-500 text-sm font-semibold">{title}</h2>
      <p className="text-slate-900 text-2xl font-bold">{number}</p>
    </div>
  );
};
