import React, { useState, useEffect } from 'react';
import AddPaymentModal from './components/AddPaymentModal';
import { paymentService } from './services/paymentService';
import { paymentCRUD } from './services/paymentCRUD';
import { projectDetails as fallbackProjectDetails, ipaSummary as fallbackIpaSummary, advancePaymentSummary as fallbackAdvancePaymentSummary, retentionSummary as fallbackRetentionSummary, paymentData as fallbackPaymentData } from './data/paymentData';
import './styles/App.css';

function App() {
  const [data, setData] = useState({
    projectDetails: fallbackProjectDetails,
    ipaSummary: fallbackIpaSummary,
    advancePaymentSummary: fallbackAdvancePaymentSummary,
    retentionSummary: fallbackRetentionSummary,
    paymentData: fallbackPaymentData
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [useSupabase, setUseSupabase] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const fetchData = async () => {
    if (!useSupabase) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const result = await paymentService.getAllData();
      setData(result);
      setError(null);
    } catch (err) {
      console.error('Error loading data from Supabase:', err);
      setError(err.message);
      setUseSupabase(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [useSupabase]);

  const handleAddPayment = async (formData) => {
    try {
      if (useSupabase) {
        await paymentCRUD.createPayment(formData);
        await fetchData();
      } else {
        // Fallback: Add to local data
        const newPayment = {
          id: Date.now(),
          no: formData.no,
          claimForMonth: formData.claim_for_month,
          grossCertifiedWork: parseFloat(formData.gross_certified_work),
          advancePaymentRecovery: parseFloat(formData.advance_payment_recovery || 0),
          lessRetention: parseFloat(formData.less_retention || 0),
          vatRecoveryAdvancePayment: parseFloat(formData.vat_recovery_advance_payment || 0),
          vat15: parseFloat(formData.vat15 || 0),
          netPaymentCertificate: parseFloat(formData.net_payment_certificate),
          submittedDate: formData.submitted_date,
          taxInvoiceDate: formData.tax_invoice_date,
          paymentStatus: formData.payment_status,
          status: formData.status,
          erfcLiveAction: formData.erfc_live_action,
          gtoLiveAction: formData.gto_live_action
        };
        setData(prev => ({
          ...prev,
          paymentData: [...prev.paymentData, newPayment]
        }));
      }
    } catch (error) {
      alert('Error adding payment: ' + error.message);
    }
  };

  const handleDeletePayment = async (id) => {
    if (!confirm('Are you sure you want to delete this payment?')) return;

    try {
      if (useSupabase) {
        await paymentCRUD.deletePayment(id);
        await fetchData();
      } else {
        setData(prev => ({
          ...prev,
          paymentData: prev.paymentData.filter(p => p.id !== id)
        }));
      }
    } catch (error) {
      alert('Error deleting payment: ' + error.message);
    }
  };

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
    if (!status) return 'status-badge';
    if (status === 'Paid' || status === 'Received') return 'status-badge status-paid';
    if (status.includes('Approved')) return 'status-badge status-approved';
    if (status.includes('Submitted')) return 'status-badge status-pending';
    return 'status-badge';
  };

  // Filter and paginate data
  const filteredData = data.paymentData.filter(item =>
    item.no?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.claimForMonth?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.paymentStatus?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p style={{color: 'white', fontSize: '18px', fontWeight: 600}}>Loading payment register data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Modern Header */}
      <header className="modern-header">
        <div className="header-content">
          <div className="header-top">
            <div className="header-title">
              <div className="logo-icon">PR</div>
              <div>
                <h1>Payment Register</h1>
                <div className="header-subtitle">
                  {data.projectDetails.projectCode} | {data.projectDetails.contractor}
                </div>
              </div>
            </div>
            <div className="header-actions">
              <button className="btn-add" onClick={() => setIsAddModalOpen(true)}>
                Add Payment
              </button>
            </div>
          </div>

          <div className="header-stats">
            <div className="stat-card">
              <div className="stat-label">Total Work Done</div>
              <div className="stat-value">{data.ipaSummary.percentWorkDone}%</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Total Payments</div>
              <div className="stat-value">{data.paymentData.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Contract Value</div>
              <div className="stat-value">{formatCurrency(data.ipaSummary.revisedContractValue / 1000000)}M</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Received</div>
              <div className="stat-value">{formatCurrency(data.ipaSummary.received / 1000000)}M</div>
            </div>
          </div>
        </div>
      </header>

      <div className="main-content">
        {error && (
          <div className="error-banner">
            <p>Could not connect to database. Showing sample data. Error: {error}</p>
          </div>
        )}

        {/* Dashboard Cards */}
        <div className="dashboard-grid">
          {/* IPA Summary Card */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">IPA Summary</h3>
              <div className="card-icon icon-primary">📊</div>
            </div>
            <div className="card-body">
              <div className="stat-row">
                <span className="stat-row-label">Original Contract</span>
                <span className="stat-row-value">{formatCurrency(data.ipaSummary.originalContractValue)}</span>
              </div>
              <div className="stat-row">
                <span className="stat-row-label">Revised Contract</span>
                <span className="stat-row-value">{formatCurrency(data.ipaSummary.revisedContractValue)}</span>
              </div>
              <div className="stat-row">
                <span className="stat-row-label">Total Work Done</span>
                <span className="stat-row-value">
                  {formatCurrency(data.ipaSummary.totalWorkDone)}
                  <span className="stat-row-percent percent-success">{data.ipaSummary.percentWorkDone}%</span>
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-row-label">Balance Work</span>
                <span className="stat-row-value">
                  {formatCurrency(data.ipaSummary.balanceWorkDone)}
                  <span className="stat-row-percent percent-warning">{data.ipaSummary.percentBalanceWorkDone}%</span>
                </span>
              </div>
            </div>
          </div>

          {/* Advance Payment Card */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Advance Payment</h3>
              <div className="card-icon icon-success">💰</div>
            </div>
            <div className="card-body">
              <div className="stat-row">
                <span className="stat-row-label">Total Advance</span>
                <span className="stat-row-value">
                  {formatCurrency(data.advancePaymentSummary.advancePayment)}
                  <span className="stat-row-percent percent-success">{data.advancePaymentSummary.percentAdvancePayment}%</span>
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-row-label">Deducted</span>
                <span className="stat-row-value">
                  {formatCurrency(data.advancePaymentSummary.deductedTillDate)}
                  <span className="stat-row-percent percent-warning">{data.advancePaymentSummary.percentDeductedTillDate}%</span>
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-row-label">Balance</span>
                <span className="stat-row-value">
                  {formatCurrency(data.advancePaymentSummary.balance)}
                  <span className="stat-row-percent percent-danger">{data.advancePaymentSummary.percentBalance}%</span>
                </span>
              </div>
            </div>
          </div>

          {/* Retention Card */}
          <div className="dashboard-card">
            <div className="card-header">
              <h3 className="card-title">Retention</h3>
              <div className="card-icon icon-warning">🔒</div>
            </div>
            <div className="card-body">
              <div className="stat-row">
                <span className="stat-row-label">Total Retention</span>
                <span className="stat-row-value">
                  {formatCurrency(data.retentionSummary.totalRetention)}
                  <span className="stat-row-percent percent-warning">{data.retentionSummary.percentTotalRetention}%</span>
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-row-label">Deducted</span>
                <span className="stat-row-value">
                  {formatCurrency(data.retentionSummary.deductedTillDate)}
                  <span className="stat-row-percent percent-success">{data.retentionSummary.percentDeductedTillDate}%</span>
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-row-label">Balance</span>
                <span className="stat-row-value">
                  {formatCurrency(data.retentionSummary.balance)}
                  <span className="stat-row-percent percent-danger">{data.retentionSummary.percentBalance}%</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Table */}
        <div className="table-container">
          <div className="table-header">
            <h2 className="table-title">Payment Records</h2>
            <div className="table-controls">
              <div className="search-box">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search payments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div style={{overflowX: 'auto'}}>
            <table className="modern-table">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Claim Period</th>
                  <th>Gross Work</th>
                  <th>Net Payment</th>
                  <th>Payment Status</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((item, index) => (
                  <tr key={index}>
                    <td><strong>{item.no}</strong></td>
                    <td>{item.claimForMonth}</td>
                    <td>{formatCurrency(item.grossCertifiedWork)}</td>
                    <td><strong>{formatCurrency(item.netPaymentCertificate)}</strong></td>
                    <td><span className={getStatusClass(item.paymentStatus)}>{item.paymentStatus}</span></td>
                    <td><span className={getStatusClass(item.status)}>{item.status}</span></td>
                    <td>
                      <div className="table-actions">
                        <button className="btn-icon btn-edit" title="Edit">✏️</button>
                        <button
                          className="btn-icon btn-delete"
                          title="Delete"
                          onClick={() => handleDeletePayment(item.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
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
              <span style={{fontWeight: 600}}>Page {currentPage} of {totalPages}</span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add Payment Modal */}
      <AddPaymentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddPayment}
      />
    </div>
  );
}

export default App;
