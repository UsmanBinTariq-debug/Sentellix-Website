import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCcw, Table2 } from "lucide-react";

const rows = [
  ["Alder House", "3", "420,000"],
  ["Birch Terrace", "2", "315,000"],
  ["Cedar Mews", "4", "560,000"],
];

export function ListingDemo() {
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setCount(count + 1);
      if (count + 1 === rows.length) setRunning(false);
    }, 480);
    return () => window.clearTimeout(timer);
  }, [running, count]);

  function run() {
    if (reduced) {
      setCount(rows.length);
      return;
    }
    setCount(0);
    setRunning(true);
  }

  return (
    <section className="demo" aria-label="Interactive listings workflow">
      <div className="demo-top">
        <span className="mono">Sample workflow</span>
        <Table2 size={21} aria-hidden="true" />
      </div>
      <h2>Listings to Sheets</h2>
      <div className="signal" aria-hidden="true">
        {Array.from({ length: 38 }, (_, i) => {
          const arch = Math.pow(Math.sin((i / 37) * Math.PI), 1.15);
          const height = 14 + arch * (55 + 42 * Math.cos(i * 0.22));
          return (
            <motion.i
              key={i}
              style={{ height: Math.round(height), borderRadius: "50%" }}
              animate={{ scaleY: running && !reduced ? [1, 0.63, 1] : 1 }}
              transition={{ duration: 0.55, delay: i * 0.009 }}
            />
          );
        })}
      </div>
      <div className="receipt">
        <div className="receipt-caption">
          <span>Sheet preview</span>
          <span>Sample data</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Beds</th>
              <th>Price ($)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row[0]}>
                {row.map((cell, j) => (
                  <td key={j}>
                    {i < count ? (
                      <motion.span initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }}>
                        {cell}
                      </motion.span>
                    ) : (
                      "—"
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="demo-foot">
        <button type="button" onClick={run} disabled={!ready || running}>
          {count === rows.length ? <RotateCcw size={15} /> : <ArrowRight size={15} />}{" "}
          {running ? "Running…" : count === rows.length ? "Replay demo" : "Run demo"}
        </button>
        <span className="mono" role="status">
          {count} / 3 rows
        </span>
      </div>
    </section>
  );
}
