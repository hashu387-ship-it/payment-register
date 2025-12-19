import React, { useState } from 'react';

const PaymentTable = ({ data }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(Math.abs(value));
  };

  const formatCurrencyWithSign = (value) => {
    if (value < 0) {
      return `(${formatCurrency(value)})`;
    }
    return formatCurrency(value);
  };

  const getStatusClass = (status) => {
    if (status === 'Paid') return 'status-paid';
    if (status === 'Received') return 'status-received';
    if (status === 'Approved via Aconex') return 'status-approved';
    if (status === 'Submitted on ACONEX') return 'status-submitted';
    if (status && status.includes('Over Due')) return 'status-overdue';
    return '';
  };

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = data.slice(startIndex, endIndex);

  const totals = data.reduce((acc, item) => ({
    grossCertifiedWork: acc.grossCertifiedWork + item.grossCertifiedWork,
    advancePaymentRecovery: acc.advancePaymentRecovery + item.advancePaymentRecovery,
    lessRetention: acc.lessRetention + item.lessRetention,
    vatRecoveryAdvancePayment: acc.vatRecoveryAdvancePayment + item.vatRecoveryAdvancePayment,
    vat15: acc.vat15 + item.vat15,
    netPaymentCertificate: acc.netPaymentCertificate + item.netPaymentCertificate
  }), {
    grossCertifiedWork: 0,
    advancePaymentRecovery: 0,
    lessRetention: 0,
    vatRecoveryAdvancePayment: 0,
    vat15: 0,
    netPaymentCertificate: 0
  });

  return (
    <div className="payment-table-container">
      <div className="table-wrapper">
        <table className="payment-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Claim for Month / Invoice</th>
              <th>Gross Certified Work (Executed Amount)</th>
              <th>Advance Payment Recovery</th>
              <th>Less Retention (5%)</th>
              <th>VAT Recovery for Advance Payment</th>
              <th>VAT 15%</th>
              <th>Net Payment Certificate</th>
              <th>Submitted on TSQDC/ ACONEX</th>
              <th>Tax Invoice serial No</th>
              <th>Payment Status</th>
              <th>Status</th>
              <th>ERFC Live Action</th>
              <th>GTO Live Action</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((item, index) => (
              <tr key={index} className={item.no.startsWith('AP') ? 'advance-payment-row' : ''}>
                <td className="cell-centered">{item.no}</td>
                <td>{item.claimForMonth}</td>
                <td className="cell-number">{formatCurrency(item.grossCertifiedWork)}</td>
                <td className="cell-number negative">{formatCurrencyWithSign(item.advancePaymentRecovery)}</td>
                <td className="cell-number negative">{formatCurrencyWithSign(item.lessRetention)}</td>
                <td className="cell-number negative">{formatCurrencyWithSign(item.vatRecoveryAdvancePayment)}</td>
                <td className="cell-number">{formatCurrency(item.vat15)}</td>
                <td className="cell-number highlight">{formatCurrency(item.netPaymentCertificate)}</td>
                <td className="cell-centered">{item.submittedDate}</td>
                <td className="cell-centered">{item.taxInvoiceDate}</td>
                <td className={`cell-centered ${getStatusClass(item.paymentStatus)}`}>{item.paymentStatus}</td>
                <td className={`cell-centered ${getStatusClass(item.status)}`}>{item.status}</td>
                <td>{item.erfcLiveAction}</td>
                <td>{item.gtoLiveAction}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="totals-row">
              <td colSpan="2"><strong>GRAND TOTAL</strong></td>
              <td className="cell-number"><strong>{formatCurrency(totals.grossCertifiedWork)}</strong></td>
              <td className="cell-number negative"><strong>{formatCurrencyWithSign(totals.advancePaymentRecovery)}</strong></td>
              <td className="cell-number negative"><strong>{formatCurrencyWithSign(totals.lessRetention)}</strong></td>
              <td className="cell-number negative"><strong>{formatCurrencyWithSign(totals.vatRecoveryAdvancePayment)}</strong></td>
              <td className="cell-number"><strong>{formatCurrency(totals.vat15)}</strong></td>
              <td className="cell-number highlight"><strong>{formatCurrency(totals.netPaymentCertificate)}</strong></td>
              <td colSpan="6"></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentTable;
