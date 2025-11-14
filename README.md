
# CSV Visualization Tool 🚀

A lightweight, client-side app to **parse, validate, visualize, and analyze CSV data**. Built with **Next.js (App Router), React, Recharts, and Zod**, this project makes CSV data exploration simple and interactive.

🎬 **Demo Video:** [Watch on YouTube](https://youtu.be/lKTpi-0OK-8)

---

## 🌟 Project Overview

This tool allows you to:

* Parse CSV files with columns: `date`, `person`, `miles`
* Validate data structure and types
* Display **overall** and **per-person** views
* Calculate metrics: **average**, **minimum**, **maximum**
* Generate **meaningful charts** 📊

Everything runs **client-side** — no backend required!

---

## 🔍 Assumptions

* CSV contains: `date`, `person`, `miles`
* Dates are treated as plain strings
* Miles must be numeric — invalid entries trigger errors
* File sizes are assumed small enough for client parsing
* No authentication required

---

## 🧰 Prerequisites

* Node.js 18 or newer
* npm

No database or external services are required.

---

## ⚙️ Setup

### Install dependencies

```bash
npm install
```

### Run the project

```bash
npm run dev
```

Open your browser at [http://localhost:3000](http://localhost:3000)

No environment variables are required. An `.env.example` is included for completeness.

---

## 📁 How to Use

### 1️⃣ Upload a CSV

Example CSV:

```csv
date,person,miles
2024-01-01,Alice,3.5
2024-01-02,Bob,2.1
2024-01-03,Alice,4.0
2024-01-04,Charlie,1.2
```

Validation includes:

* Required headers
* Numeric miles
* No empty rows
* Malformed rows → show clear error message

---

### 2️⃣ Charts / Views 📈

* **Overall chart** – line chart of miles over time
* **Per-person chart** – bar chart by participant

---

### 3️⃣ Metrics 🧮

Both **per-person** and **overall** metrics are displayed:

* Average
* Minimum
* Maximum

Displayed in simple cards/tables for quick overview.

---

### 4️⃣ Error Handling ⚠️

Handled cases include:

* Missing headers
* Non-numeric miles
* Invalid file type
* Malformed rows

Errors appear **directly below the upload field**.

---

### 5️⃣ Verification Steps for Grading 📝

1. Upload the sample CSV → no errors
2. Check that both charts render
3. Verify metrics match the data
4. Upload a file with wrong columns → should show an error
5. Upload a file with `miles = "abc"` → should show an error

---

## 📌 Features & Limitations

### ✅ What Works

* Robust CSV validation using Zod
* Header checking
* Numeric coercion for miles
* Responsive charts
* Simple, clean UI
* Fully client-side

### ⚠️ Limitations / Future Improvements

* Better date parsing
* Save or compare multiple uploads
* CSV export for processed data
* Dark mode

---

## 🏗️ Architecture Notes

```
/components     → charts, uploader, metrics
/lib            → CSV validation (Zod schema + header checker)
/style.css      → custom styling
```

* Top-level state passed down to child components
* Recharts for visualization
* Zod for validation

---

## 🎨 Accessibility & UI

* Clear labels & headings
* Good text contrast
* Responsive layout
* Touch-friendly input area
* Visible, readable error messages

---

Experience the app live in action 🎬: [Demo Video](https://youtu.be/lKTpi-0OK-8)

---

