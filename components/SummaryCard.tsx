import React from "react";
import "./style.css";

interface SummaryCardProps {
  title: string;
  value: number | string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value }) => {
  return (
    <div className="summary-card">
      <p>{value}</p>
      <h3>{title}</h3>
    </div>
  );
};

export default SummaryCard;
