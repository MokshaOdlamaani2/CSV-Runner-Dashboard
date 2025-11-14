"use client";
import "./style.css";

import { Card } from "@/components/ui/card";

export default function PerPersonMetrics({ data }: { data: Record<string, any[]> }) {
  const metrics = Object.entries(data).map(([person, rows]) => {
    const miles = rows.map((r) => r.miles);
    const avg = (miles.reduce((a, b) => a + b, 0) / miles.length).toFixed(2);
    const min = Math.min(...miles);
    const max = Math.max(...miles);
    return { person, avg, min, max };
  });

  return (
    <Card className="card-custom space-y-4">
      <h2 className="text-xl font-bold text-gray-700">Per-Person Metrics</h2>
      <table className="table-custom">
        <thead>
          <tr>
            <th>Person</th>
            <th>Average</th>
            <th>Min</th>
            <th>Max</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((m, idx) => (
            <tr key={m.person} className={idx % 2 === 0 ? "bg-gray-50" : ""}>
              <td>{m.person}</td>
              <td>{m.avg}</td>
              <td>{m.min}</td>
              <td>{m.max}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
