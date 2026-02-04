'use client';

import { useState, FormEvent, ChangeEvent } from 'react';

export default function Home() {
  const [inputA, setInputA] = useState<string>('');
  const [inputB, setInputB] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);

  const parseInput = (value: string): number => {
    if (value.trim() === '') return 0;
    const parsed = parseFloat(value);
    return isNaN(parsed) ? 0 : parsed;
  };

  const isValidNumber = (value: string): boolean => {
    if (value.trim() === '') return true;
    return !isNaN(parseFloat(value)) && isFinite(parseFloat(value));
  };

  const handleInputChange = (
    setter: (value: string) => void,
    value: string
  ) => {
    // Allow negative sign, digits, and one decimal point
    if (value === '' || value === '-' || /^-?\d*\.?\d*$/.test(value)) {
      setter(value);
    }
  };

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault();
    const numA = parseInput(inputA);
    const numB = parseInput(inputB);
    setResult(numA + numB);
  };

  const handleClear = () => {
    setInputA('');
    setInputB('');
    setResult(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Addition Calculator
        </h1>

        <form onSubmit={handleCalculate} className="space-y-6">
          {/* Input A */}
          <div>
            <label
              htmlFor="inputA"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Number A
            </label>
            <input
              id="inputA"
              type="text"
              inputMode="decimal"
              value={inputA}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleInputChange(setInputA, e.target.value)
              }
              placeholder="0"
              className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
            />
          </div>

          {/* Input B */}
          <div>
            <label
              htmlFor="inputB"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Number B
            </label>
            <input
              id="inputB"
              type="text"
              inputMode="decimal"
              value={inputB}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleInputChange(setInputB, e.target.value)
              }
              placeholder="0"
              className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
            />
          </div>

          {/* Calculate Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-4 px-6 rounded-xl transition-colors text-lg shadow-md hover:shadow-lg"
          >
            Calculate
          </button>

          {/* Result Display */}
          {result !== null && (
            <div className="bg-indigo-50 border-2 border-indigo-200 rounded-xl p-6 text-center animate-fadeIn">
              <p className="text-sm text-gray-600 mb-1">Result</p>
              <p className="text-2xl font-bold text-indigo-700">
                {parseInput(inputA)} + {parseInput(inputB)} = {result}
              </p>
            </div>
          )}

          {/* Clear Button */}
          <button
            type="button"
            onClick={handleClear}
            className="w-full bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-gray-800 font-semibold py-4 px-6 rounded-xl transition-colors text-lg"
          >
            Clear
          </button>
        </form>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </main>
  );
}
