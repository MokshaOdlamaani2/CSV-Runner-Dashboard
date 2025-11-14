"use client";
import React, { useState } from "react";
import Papa from "papaparse";
import { CsvDataSchema, validateCsvHeaders } from "../lib/csvValidation";

export default function CsvUploader({ onDataLoaded }: { onDataLoaded: any }) {
  const [error, setError] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const rows = results.data as Record<string, any>[];

          // Validate headers
          validateCsvHeaders(results.meta.fields || []);

          // Validate rows + types
          const parsed = CsvDataSchema.parse(rows);

          // Send valid data to parent
          onDataLoaded(parsed);
        } catch (err: any) {
          setError(err.message);
        }
      },
      error: (err) => setError(err.message),
    });
  };

  return (
    <div className="csv-wrapper">
      <input
        type="file"
        accept=".csv"
        className="csv-upload"
        onChange={handleFile}
      />

      {error && (
        <p className="csv-error">
          <strong>Error:</strong> {error}
        </p>
      )}
    </div>
  );
}
