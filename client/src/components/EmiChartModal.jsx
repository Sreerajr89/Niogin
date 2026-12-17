import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, Info, Sparkles, ArrowRight, Table2 } from "lucide-react";
import {
  EMI_CHART_AMOUNTS,
  EMI_CHART_TENURES,
  ALLOWED_TENURES_MAP,
  calculateEMI,
  formatINR,
  MONTHLY_INTEREST_RATE,
} from "../data/emiChartData";

export default function EmiChartModal({
  isOpen,
  onClose,
  selectedAmount,
  selectedTenure,
  onSelectPlan,
}) {
  const [filterRange, setFilterRange] = useState("all"); // 'all', 'starter', 'mid', 'high'

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredAmounts = EMI_CHART_AMOUNTS.filter((amt) => {
    if (filterRange === "starter") return amt <= 200000;
    if (filterRange === "mid") return amt > 200000 && amt <= 500000;
    if (filterRange === "high") return amt > 500000;
    return true;
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window (Dark theme matching official screenshots) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative w-full max-w-6xl max-h-[92vh] bg-[#000000] text-white border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10"
        >
          {/* Header (Exact wording from Images 2, 3, 4) */}
          <div className="p-5 sm:p-6 md:p-7 border-b border-slate-850 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0a0a0a]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0074c8]/20 text-[#38b6ff] text-xs font-semibold uppercase tracking-wider">
                  <Sparkles size={12} /> Official Schedule
                </span>
                <span className="text-xs text-slate-400">
                  Click any EMI to auto-select
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                EMI Chart — {MONTHLY_INTEREST_RATE}% Monthly Interest
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Amounts in ₹ | EMI rounded to nearest rupee
              </p>
            </div>

            {/* Quick Filter Buttons & Close */}
            <div className="flex items-center gap-2 self-end sm:self-center">
              <div className="hidden md:flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs">
                {[
                  { id: "all", label: "All Amounts" },
                  { id: "starter", label: "₹50K - ₹2L" },
                  { id: "mid", label: "₹2.5L - ₹5L" },
                  { id: "high", label: "₹6L - ₹10L" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setFilterRange(tab.id)}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                      filterRange === tab.id
                        ? "bg-[#0074c8] text-white shadow-sm"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center border border-slate-800 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Table Container with Horizontal & Vertical Scrolling */}
          <div className="flex-1 overflow-auto p-3 sm:p-5 relative scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900">
            <div className="min-w-[950px] inline-block align-middle w-full">
              <table className="w-full border-collapse text-left text-sm">
                {/* Table Header */}
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {/* Sticky Loan Amount Column Header */}
                    <th
                      scope="col"
                      className="sticky left-0 z-20 bg-[#000000] py-3.5 px-4 font-bold text-white shadow-[2px_0_5px_rgba(0,0,0,0.5)] border-r border-slate-850 min-w-[130px]"
                    >
                      Loan Amount
                    </th>
                    {EMI_CHART_TENURES.map((tenure) => (
                      <th
                        key={tenure}
                        scope="col"
                        className={`py-3.5 px-3 text-center min-w-[80px] ${
                          selectedTenure === tenure
                            ? "text-[#38b6ff] bg-[#38b6ff]/10 font-black rounded-t-lg"
                            : "text-slate-300 font-bold"
                        }`}
                      >
                        {tenure}
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody className="divide-y divide-slate-850 font-mono text-xs">
                  {filteredAmounts.map((amount) => {
                    const isRowSelected = selectedAmount === amount;
                    const allowedTenures = ALLOWED_TENURES_MAP[amount] || [];

                    return (
                      <tr
                        key={amount}
                        className={`transition-colors ${
                          isRowSelected
                            ? "bg-[#0074c8]/10"
                            : "hover:bg-slate-900/60"
                        }`}
                      >
                        {/* Sticky Loan Amount Column */}
                        <th
                          scope="row"
                          className={`sticky left-0 z-10 py-3.5 px-4 font-bold whitespace-nowrap border-r border-slate-850 shadow-[2px_0_5px_rgba(0,0,0,0.5)] ${
                            isRowSelected
                              ? "bg-[#0c1f3b] text-[#38b6ff]"
                              : "bg-[#000000] text-white"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span>₹{amount.toLocaleString("en-IN")}</span>
                            {isRowSelected && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#38b6ff]" />
                            )}
                          </div>
                        </th>

                        {/* Tenure Values */}
                        {EMI_CHART_TENURES.map((tenure) => {
                          const isAllowed = allowedTenures.includes(tenure);
                          const isExactCell =
                            isRowSelected && selectedTenure === tenure;
                          const emiValue = isAllowed
                            ? calculateEMI(amount, tenure, MONTHLY_INTEREST_RATE)
                            : null;

                          return (
                            <td
                              key={tenure}
                              onClick={() => {
                                if (isAllowed && onSelectPlan) {
                                  onSelectPlan(amount, tenure);
                                }
                              }}
                              className={`py-3.5 px-3 text-center transition-all ${
                                !isAllowed
                                  ? "text-slate-650 cursor-not-allowed select-none"
                                  : isExactCell
                                  ? "bg-[#0074c8] text-white font-extrabold shadow-inner cursor-pointer scale-105 rounded-md"
                                  : selectedTenure === tenure
                                  ? "bg-[#38b6ff]/5 text-slate-200 hover:bg-[#0074c8]/30 hover:text-white cursor-pointer"
                                  : "text-slate-300 hover:bg-[#0074c8]/30 hover:text-white cursor-pointer font-medium"
                              }`}
                              title={
                                isAllowed
                                  ? `Select ₹${amount.toLocaleString("en-IN")} for ${tenure} months @ ₹${emiValue?.toLocaleString("en-IN")}/mo`
                                  : "Tenure not available for this loan amount"
                              }
                            >
                              {isAllowed ? (
                                <span className="inline-block">
                                  ₹{emiValue.toLocaleString("en-IN")}
                                </span>
                              ) : (
                                <span className="text-slate-600">—</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer Info & Active Selection Banner */}
          <div className="p-4 sm:p-5 border-t border-slate-850 bg-[#0a0a0a] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                <Info size={16} />
              </div>
              <p className="text-xs text-slate-400">
                Selected:{" "}
                <span className="font-bold text-white">
                  ₹{Number(selectedAmount || 100000).toLocaleString("en-IN")}
                </span>{" "}
                for{" "}
                <span className="font-bold text-white">
                  {selectedTenure || 12} Months
                </span>{" "}
                ={" "}
                <span className="font-bold text-[#38b6ff]">
                  ₹
                  {calculateEMI(
                    selectedAmount || 100000,
                    selectedTenure || 12,
                    MONTHLY_INTEREST_RATE
                  ).toLocaleString("en-IN")}
                  /month
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-bold transition-all cursor-pointer"
              >
                Close Chart
              </button>
              {onSelectPlan && (
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-[#0074c8] hover:bg-[#0063ab] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-[#0074c8]/20 transition-all cursor-pointer"
                >
                  <Check size={14} /> Apply Selected Plan
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
