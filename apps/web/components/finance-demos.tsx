"use client";
import { useEffect, useState } from "react";
import { AmountInput, BalanceChart, CandlestickChart, CardForm, CreditCard, CurrencySwap, LoanCalculator, SavingsGoal, StockTicker, TipSplitter, TransactionList } from "@ashutoshswamy/smoui";
import type { Candle, Quote, Transaction } from "@ashutoshswamy/smoui";

/** Seeded walk, so server and client render the same numbers. */
function walk(n: number, start: number, vol: number, seed: number, drift = 0) {
  let s = seed, v = start;
  const rnd = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296) - 0.5;
  return Array.from({ length: n }, () => (v += rnd() * vol + drift));
}

const PERIODS = [
  { label: "1W", data: walk(7, 24100, 900, 11, 120) },
  { label: "1M", data: walk(30, 22800, 800, 5, 70) },
  { label: "1Y", data: walk(52, 17200, 1400, 9, 150) },
  { label: "All", data: walk(60, 6000, 1800, 3, 340) },
];

export const BalanceDemo = () => <div className="w-full max-w-xl"><BalanceChart periods={PERIODS} title="Total balance" /></div>;

const TX: Transaction[] = [
  { id: "1", merchant: "Northwind Roasters", category: "Coffee", amount: -4.8, group: "Today", time: "8:42 AM", note: "Flat white" },
  { id: "2", merchant: "Halden Payroll", category: "Salary", amount: 4200, group: "Today", time: "6:00 AM", note: "October pay" },
  { id: "3", merchant: "Metro Transit", category: "Transport", amount: -2.75, group: "Today", time: "7:55 AM", pending: true },
  { id: "4", merchant: "Greenleaf Market", category: "Groceries", amount: -63.18, group: "Yesterday", time: "6:20 PM", note: "Weekly shop" },
  { id: "5", merchant: "Pulse Fitness", category: "Health", amount: -29, group: "Yesterday", time: "12:00 PM", note: "Monthly membership" },
  { id: "6", merchant: "Orbit Cinemas", category: "Entertainment", amount: -24.5, group: "Yesterday", time: "9:10 PM" },
];

export const TransactionsDemo = () => <div className="w-full max-w-md"><TransactionList items={TX} /></div>;

const H = (open: number, end: number, seed: number) => walk(18, 0, end * 0.004, seed).map((n, i) => open + ((end - open) * i) / 17 + n * Math.sin((i / 17) * Math.PI));
const START: Quote[] = [
  { symbol: "AAPL", name: "Apple Inc.", price: 227.52, open: 226.1, history: H(226.1, 227.52, 1) },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 431.18, open: 433.9, history: H(433.9, 431.18, 2) },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: 138.07, open: 135.2, history: H(135.2, 138.07, 3) },
  { symbol: "TSLA", name: "Tesla Inc.", price: 248.4, open: 252.75, history: H(252.75, 248.4, 4) },
  { symbol: "AMZN", name: "Amazon.com", price: 197.93, open: 196.4, history: H(196.4, 197.93, 5) },
];

/** Simulated feed: every 1.4 seconds a random symbol moves a little. */
export function TickerDemo() {
  const [items, setItems] = useState(START);
  useEffect(() => {
    const t = setInterval(() => setItems((all) => all.map((q, i) => (i === Math.floor(Math.random() * all.length) ? { ...q, price: Math.round((q.price * (1 + (Math.random() - 0.48) * 0.006)) * 100) / 100 } : q))), 1400);
    return () => clearInterval(t);
  }, []);
  return <div className="w-full max-w-md"><StockTicker items={items} /></div>;
}

export function CardDemo() {
  return <CardForm cta="Pay $190.00" onSubmit={() => new Promise((r) => setTimeout(r, 1200))} />;
}

export const AmountDemo = () => <AmountInput label="Amount to send" max={2480} defaultValue={120} quick={[10, 50, 100]} />;

export const ConverterDemo = () => (
  <div className="grid w-full justify-items-center gap-3">
    <CurrencySwap rates={{ USD: 1, EUR: 0.92, GBP: 0.79, JPY: 151.2, INR: 83.4, CAD: 1.36 }} defaultFrom="USD" defaultTo="EUR" />
    <p className="text-xs opacity-50">Illustrative rates</p>
  </div>
);

export const LoanDemo = () => <LoanCalculator />;

const CANDLES: Candle[] = (() => {
  const close = walk(36, 120, 9, 21, 0.6);
  return close.map((c, i) => {
    const o = i ? close[i - 1] : c - 2, h = Math.max(o, c) + 1.5 + ((i * 7) % 5), l = Math.min(o, c) - 1.5 - ((i * 3) % 4);
    return { label: `Day ${i + 1}`, open: +o.toFixed(2), high: +h.toFixed(2), low: +l.toFixed(2), close: +c.toFixed(2) };
  });
})();

export const CandlesDemo = () => <div className="w-full max-w-2xl"><CandlestickChart data={CANDLES} /></div>;

export const CreditCardDemo = () => <CreditCard number="4242 4242 4242 8431" name="Ada Lovelace" expiry="09/29" cvc="418" />;
export const SavingsDemo = () => <SavingsGoal name="Lisbon trip" target={1500} defaultSaved={920} />;
export const TipDemo = () => <TipSplitter />;

const cell = "min-w-0 rounded-lg bg-bg p-4 sm:p-5 md:p-7";

const EARLIER: Transaction[] = [
  { id: "7", merchant: "Tidewater Books", category: "Shopping", amount: -18.4, group: "Monday", time: "4:35 PM" },
  { id: "8", merchant: "Ferry Lane Bakery", category: "Food", amount: -9.6, group: "Monday", time: "8:15 AM" },
];

/** The landing page's hero: a small money app, assembled from the library and fully working. */
export const MoneyScreen = () => (
  <div className="grid gap-3 grid-cols-[minmax(0,1fr)] rounded-xl bg-surface p-2 text-left sm:p-3 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
    <div className="grid min-w-0 gap-3">
      <div className={cell}><BalanceChart periods={PERIODS} title="Total balance" height={220} /></div>
      <div className="grid gap-3 md:grid-cols-2">
        <div className={`${cell} grid grid-cols-[minmax(0,1fr)] place-items-center`}><CreditCardDemo /></div>
        <div className={`${cell} grid grid-cols-[minmax(0,1fr)] place-items-center`}><SavingsDemo /></div>
      </div>
    </div>
    <div className={cell}><TransactionList items={[...TX, ...EARLIER]} /></div>
  </div>
);
