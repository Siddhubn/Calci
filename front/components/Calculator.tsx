"use client";

import { useState } from "react";
import { add, subtract } from "@/services/calculator";

export default function Calculator() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validateInputs = () => {
    if (a.trim() === "" || b.trim() === "") {
      setError("Please enter both numbers");
      return false;
    }

    if (isNaN(Number(a)) || isNaN(Number(b))) {
      setError("Only numeric values are allowed");
      return false;
    }

    setError("");
    return true;
  };

  const handleAdd = async () => {
    if (!validateInputs()) return;

    try {
      setLoading(true);

      const data = await add(
        Number(a),
        Number(b)
      );

      setResult(data.result);
    } catch {
      setError("Failed to perform addition");
    } finally {
      setLoading(false);
    }
  };

  const handleSubtract = async () => {
    if (!validateInputs()) return;

    try {
      setLoading(true);

      const data = await subtract(
        Number(a),
        Number(b)
      );

      setResult(data.result);
    } catch {
      setError("Failed to perform subtraction");
    } finally {
      setLoading(false);
    }
  };

  const clearFields = () => {
    setA("");
    setB("");
    setResult(null);
    setError("");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-center text-white mb-2">
          Calculator
        </h1>

        <p className="text-center text-slate-400 mb-8">
          Go + Gin + Next.js Learning Project
        </p>

        <div className="space-y-4">
          <input
            type="number"
            placeholder="First Number"
            value={a}
            onChange={(e) => setA(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
          />

          <input
            type="number"
            placeholder="Second Number"
            value={b}
            onChange={(e) => setB(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
          />
        </div>

        {error && (
          <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            onClick={handleAdd}
            disabled={loading}
            className="rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
          >
            Add
          </button>

          <button
            onClick={handleSubtract}
            disabled={loading}
            className="rounded-lg bg-orange-600 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-50"
          >
            Subtract
          </button>
        </div>

        <button
          onClick={clearFields}
          className="mt-3 w-full rounded-lg border border-slate-700 py-3 text-slate-300 transition hover:bg-slate-800"
        >
          Clear
        </button>

        <div className="mt-8 rounded-xl bg-slate-800 p-5 text-center">
          <p className="text-slate-400 text-sm mb-2">
            Result
          </p>

          {loading ? (
            <p className="text-xl font-semibold text-blue-400">
              Calculating...
            </p>
          ) : (
            <p className="text-4xl font-bold text-white">
              {result ?? "-"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}