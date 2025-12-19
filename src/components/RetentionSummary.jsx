import React from 'react';

const RetentionSummary = ({ data }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  return (
    <div className="retention-summary">
      <h3>SUMMARY OF RETENTION IPA</h3>
      <div className="summary-table">
        <table>
          <thead>
            <tr className="retention-header">
              <th>Total Retention</th>
              <th>{formatCurrency(data.totalRetention)}</th>
              <th className="percent-col">{data.percentTotalRetention}%</th>
            </tr>
          </thead>
          <tbody>
            <tr className="deducted-row">
              <td>Deducted till Date</td>
              <td>{formatCurrency(data.deductedTillDate)}</td>
              <td className="percent-col">{data.percentDeductedTillDate}%</td>
            </tr>
            <tr className="balance-row">
              <td>Balance</td>
              <td>{formatCurrency(data.balance)}</td>
              <td className="percent-col">{data.percentBalance}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RetentionSummary;
