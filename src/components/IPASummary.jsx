import React from 'react';

const IPASummary = ({ data }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  return (
    <div className="ipa-summary">
      <h3>SUMMARY OF IPA's (without VAT)</h3>
      <div className="summary-grid">
        <div className="summary-row contract-values">
          <div className="summary-item">
            <span className="summary-label">Original Contract Value</span>
            <span className="summary-value">{formatCurrency(data.originalContractValue)}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Revised Contract Value</span>
            <span className="summary-value">{formatCurrency(data.revisedContractValue)}</span>
          </div>
        </div>

        <div className="summary-row status-row">
          <div className="summary-item under-review">
            <span className="summary-label">Under Review</span>
            <span className="summary-value">{formatCurrency(data.underReview)}</span>
            <span className="summary-percent">-</span>
          </div>
        </div>

        <div className="summary-row status-row">
          <div className="summary-item submitted-aconex">
            <span className="summary-label">Submitted on ACONEX</span>
            <span className="summary-value">{formatCurrency(data.submittedOnAconex)}</span>
            <span className="summary-percent">{data.percentSubmittedOnAconex}%</span>
          </div>
        </div>

        <div className="summary-row status-row">
          <div className="summary-item approved-aconex">
            <span className="summary-label">Approved Via Aconex</span>
            <span className="summary-value">{formatCurrency(data.approvedViaAconex)}</span>
            <span className="summary-percent">{data.percentApprovedViaAconex}%</span>
          </div>
        </div>

        <div className="summary-row status-row">
          <div className="summary-item received">
            <span className="summary-label">Received</span>
            <span className="summary-value">{formatCurrency(data.received)}</span>
            <span className="summary-percent">{data.percentReceived}%</span>
          </div>
        </div>

        <div className="summary-row total-row">
          <div className="summary-item total-work">
            <span className="summary-label">Total Work Done</span>
            <span className="summary-value">{formatCurrency(data.totalWorkDone)}</span>
            <span className="summary-percent">{data.percentWorkDone}%</span>
          </div>
        </div>

        <div className="summary-row balance-row">
          <div className="summary-item balance-work">
            <span className="summary-label">Balance Work Done</span>
            <span className="summary-value">{formatCurrency(data.balanceWorkDone)}</span>
            <span className="summary-percent">{data.percentBalanceWorkDone}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPASummary;
