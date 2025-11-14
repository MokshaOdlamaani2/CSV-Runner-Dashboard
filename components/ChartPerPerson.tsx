"use client";
import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import "./style.css";

interface ChartPerPersonProps {
  data: { name: string; miles: number }[];
}

const ChartPerPerson: React.FC<ChartPerPersonProps> = ({ data }) => {
  return (
    <div className="chart-container">
      <h3>Miles by Person</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="miles" fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartPerPerson;
