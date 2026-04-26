import React from 'react';
import { useAppHelper } from '../context/MindEaseContext';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from 'recharts';

const MoodDashboard = () => {
  const { history } = useAppHelper();

  // Convert history data for chart
  const data = history
    .map((item) => ({
      date: new Date(item.date).toLocaleDateString(),
      score: item.score
    }))
    .reverse();

  // If no data
  if (data.length === 0) {
    return (
      <div className="card">
        <h3 style={{ textAlign: 'center' }}>Mood Dashboard</h3>
        <p style={{ textAlign: 'center' }}>No data available</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 style={{ textAlign: 'center', marginBottom: '1rem' }}>
        📊 Your Stress Trend
      </h3>

      <p style={{ textAlign: 'center', color: 'gray' }}>
        Your stress trend over time
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#6366f1"
            strokeWidth={3}
            dot={{ r: 5 }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* ✅ FIXED CONDITION */}
      {data.length > 0 && data[data.length - 1].score > 70 && (
        <p style={{ color: 'red', textAlign: 'center', marginTop: '1rem' }}>
          ⚠️ Your stress is high. Try relaxation exercises.
        </p>
      )}
    </div>
  );
};

export default MoodDashboard;