import * as React from 'react';

export type TimesTableContextType = {
  history: number[];                           // numbers generated so far
  currentInput: string;
  currentRows: string[];
  setCurrentInput: (val: string) => void;
  setCurrentRows: (rows: string[]) => void;
  generateTable: (n: number) => void;
  clearCurrentRows: () => void;
  clearHistory: () => void;
};

const TimesTableContext = React.createContext<TimesTableContextType | null>(null);

export const TimesTableProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [history, setHistory] = React.useState<number[]>([]);
  const [currentInput, setCurrentInput] = React.useState<string>('');
  const [currentRows, setCurrentRows] = React.useState<string[]>([]);

  const generateTable = (n: number) => {
    if (!Number.isInteger(n)) return;
    setCurrentInput(String(n));
    const rows = Array.from({ length: 10 }, (_, i) => {
      const k = i + 1;
      return `${n} × ${k} = ${n * k}`;
    });
    setCurrentRows(rows);
    setHistory((prev) => (prev.includes(n) ? prev : [...prev, n]));
  };

  const clearCurrentRows = () => setCurrentRows([]);
  const clearHistory = () => setHistory([]);

  const value: TimesTableContextType = {
    history,
    currentInput,
    currentRows,
    setCurrentInput,
    setCurrentRows,
    generateTable,
    clearCurrentRows,
    clearHistory,
  };

  return <TimesTableContext.Provider value={value}>{children}</TimesTableContext.Provider>;
};

export const useTimesTable = (): TimesTableContextType => {
  const ctx = React.useContext(TimesTableContext);
  if (!ctx) throw new Error('useTimesTable must be used inside TimesTableProvider');
  return ctx;
};
