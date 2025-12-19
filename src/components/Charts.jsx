import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Charts = ({ ipaSummary, paymentData }) => {
  const workDoneData = [
    { name: 'Work Done', value: ipaSummary.percentWorkDone },
    { name: 'Balance', value: ipaSummary.percentBalanceWorkDone }
  ];

  const COLORS_PIE = ['#4ECDC4', '#FF6B6B'];

  const advancePaymentData = [
    { name: 'AP', value: 32 },
    { name: 'IPA', value: 68 }
  ];

  const COLORS_AP = ['#FFA726', '#FFE082'];

  const monthlyPayments = paymentData
    .filter(item => item.no.startsWith('IPA'))
    .slice(-12)
    .map(item => ({
      name: item.no,
      amount: item.netPaymentCertificate / 1000000
    }));

  return (
    <div className="charts-section">
      <div className="chart-container">
        <h4>Work Progress</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={workDoneData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {workDoneData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS_PIE[index % COLORS_PIE.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h4>Payment Distribution</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={advancePaymentData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {advancePaymentData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS_AP[index % COLORS_AP.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container chart-wide">
        <h4>Monthly Payments (Million SAR)</h4>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={monthlyPayments}>
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
            <YAxis />
            <Tooltip formatter={(value) => `${value.toFixed(2)}M`} />
            <Legend />
            <Bar dataKey="amount" fill="#FFA726" name="Net Payment" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Charts;
