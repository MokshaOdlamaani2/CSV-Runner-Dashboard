"use client";
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import "./style.css";


interface ChartOverallProps {
  data: { date: string; miles: number }[];
}

const ChartOverall: React.FC<ChartOverallProps> = ({ data }) => {
  return (
    <div className="chart-container">
      <h3>Total Miles Over Time</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="miles" stroke="#6366f1" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartOverall;
