"use client";

import React, { useState } from "react";
import CsvUploader from "../components/CsvUploader";
import SummaryCard from "../components/SummaryCard";
import ChartOverall from "../components/ChartOverall";
import ChartPerPerson from "../components/ChartPerPerson";

// ✔ Import the correct validation tools
import { CsvDataSchema, validateCsvHeaders } from "../lib/csvValidation";

export default function HomePage() {
  const [data, setData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleDataLoaded = (csvData: any[]) => {
    try {
      setError(null);

      // ✔ Validate headers (csvUploader also does this, but this is defensive)
      if (csvData.length > 0) {
        validateCsvHeaders(Object.keys(csvData[0]));
      }

      // ✔ Validate full CSV rows and types
      const parsed = CsvDataSchema.parse(csvData);

      setData(parsed);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Invalid CSV format.");
      return;
    }
  };

  // Compute summaries
  const totalMiles = data.reduce((acc, row) => acc + Number(row.miles || 0), 0);
  const totalRunners = new Set(data.map((row) => row.person)).size;

  // Data for charts
  const milesOverTime = data.map((row) => ({
    date: row.date,
    miles: Number(row.miles),
  }));

  const milesPerPersonMap: Record<string, number> = {};
  data.forEach((row) => {
    milesPerPersonMap[row.person] =
      (milesPerPersonMap[row.person] || 0) + Number(row.miles);
  });

  const milesPerPerson = Object.entries(milesPerPersonMap).map(
    ([person, miles]) => ({ name: person, miles })
  );

  return (
    <div style={{ padding: "2rem" }}>
      <h1>CSV Runner Dashboard</h1>

      <CsvUploader onDataLoaded={handleDataLoaded} />

      {error && (
        <p
          style={{
            marginTop: "1rem",
            padding: "1rem",
            background: "#fee2e2",
            border: "1px solid #fca5a5",
            color: "#b91c1c",
            borderRadius: "8px",
          }}
        >
          <strong>Error:</strong> {error}
        </p>
      )}

      {data.length > 0 && (
        <>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
            <SummaryCard title="Total Miles" value={totalMiles} />
            <SummaryCard title="Total Runners" value={totalRunners} />
          </div>

          <ChartOverall data={milesOverTime} />
          <ChartPerPerson data={milesPerPerson} />
        </>
      )}
    </div>
  );
}
