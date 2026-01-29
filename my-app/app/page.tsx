"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [feelings, setFeelings] = useState<string[]>([]);

  const fetchFeelings = async () => {
    try {
      const res = await fetch("/api/feelings");
      const data = await res.json();
      setFeelings(data.feelings || []);
    } catch (e) {
      console.error("Failed to fetch feelings", e);
    }
  };

  useEffect(() => {
    fetchFeelings();
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center p-24 bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50 font-sans">
      <h1 className="text-4xl font-bold mb-8">Feelings Tracker</h1>

      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
            <tr>
              <th className="p-4 font-semibold text-zinc-600 dark:text-zinc-400">
                Feeling
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {feelings.length === 0 ? (
              <tr>
                <td className="p-8 text-center text-zinc-500 italic">
                  No feelings recorded yet.
                </td>
              </tr>
            ) : (
              feelings.map((feeling, i) => (
                <tr
                  key={i}
                  className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                >
                  <td className="p-4">{feeling}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
