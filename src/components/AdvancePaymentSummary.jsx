import React from 'react';

const AdvancePaymentSummary = ({ data }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  return (
    <div className="advance-payment-summary">
      <h3>SUMMARY OF ADVANCE PAYMENT RECOVERY IPA</h3>
      <div className="summary-table">
        <table>
          <thead>
            <tr>
              <th>Advance Payment</th>
              <th>{formatCurrency(data.advancePayment)}</th>
              <th className="percent-col">{data.percentAdvancePayment}%</th>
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
              <td className="percent-col red-bg">{data.percentBalance}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdvancePaymentSummary;
