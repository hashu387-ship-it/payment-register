import React, { useState } from 'react';

const AddPaymentModal = ({ isOpen, onClose, onSave, projectId }) => {
  const [formData, setFormData] = useState({
    no: '',
    claim_for_month: '',
    gross_certified_work: '',
    advance_payment_recovery: '',
    less_retention: '',
    vat_recovery_advance_payment: '',
    vat15: '',
    net_payment_certificate: '',
    submitted_date: '',
    tax_invoice_date: '',
    payment_status: 'Pending',
    status: 'Draft',
    erfc_live_action: '',
    gto_live_action: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Payment</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="payment-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Payment No. *</label>
              <input
                type="text"
                name="no"
                value={formData.no}
                onChange={handleChange}
                placeholder="e.g., IPA 25"
                required
              />
            </div>

            <div className="form-group">
              <label>Claim Period *</label>
              <input
                type="text"
                name="claim_for_month"
                value={formData.claim_for_month}
                onChange={handleChange}
                placeholder="e.g., Jan 1st 2024 — Jan 31st 2024"
                required
              />
            </div>

            <div className="form-group">
              <label>Gross Certified Work *</label>
              <input
                type="number"
                step="0.01"
                name="gross_certified_work"
                value={formData.gross_certified_work}
                onChange={handleChange}
                placeholder="0.00"
                required
              />
            </div>

            <div className="form-group">
              <label>Advance Payment Recovery</label>
              <input
                type="number"
                step="0.01"
                name="advance_payment_recovery"
                value={formData.advance_payment_recovery}
                onChange={handleChange}
                placeholder="0.00"
              />
            </div>

            <div className="form-group">
              <label>Less Retention (5%)</label>
              <input
                type="number"
                step="0.01"
                name="less_retention"
                value={formData.less_retention}
                onChange={handleChange}
                placeholder="0.00"
              />
            </div>

            <div className="form-group">
              <label>VAT Recovery</label>
              <input
                type="number"
                step="0.01"
                name="vat_recovery_advance_payment"
                value={formData.vat_recovery_advance_payment}
                onChange={handleChange}
                placeholder="0.00"
              />
            </div>

            <div className="form-group">
              <label>VAT 15%</label>
              <input
                type="number"
                step="0.01"
                name="vat15"
                value={formData.vat15}
                onChange={handleChange}
                placeholder="0.00"
              />
            </div>

            <div className="form-group">
              <label>Net Payment Certificate *</label>
              <input
                type="number"
                step="0.01"
                name="net_payment_certificate"
                value={formData.net_payment_certificate}
                onChange={handleChange}
                placeholder="0.00"
                required
              />
            </div>

            <div className="form-group">
              <label>Submitted Date</label>
              <input
                type="text"
                name="submitted_date"
                value={formData.submitted_date}
                onChange={handleChange}
                placeholder="DD/MM/YY"
              />
            </div>

            <div className="form-group">
              <label>Tax Invoice Date</label>
              <input
                type="text"
                name="tax_invoice_date"
                value={formData.tax_invoice_date}
                onChange={handleChange}
                placeholder="DD/MM/YY"
              />
            </div>

            <div className="form-group">
              <label>Payment Status</label>
              <select
                name="payment_status"
                value={formData.payment_status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="Submitted on ACONEX">Submitted on ACONEX</option>
                <option value="Approved via Aconex">Approved via Aconex</option>
                <option value="Paid">Paid</option>
              </select>
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Draft">Draft</option>
                <option value="Submitted on ACONEX">Submitted on ACONEX</option>
                <option value="Approved via Aconex">Approved via Aconex</option>
                <option value="Received">Received</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>ERFC Live Action</label>
              <input
                type="text"
                name="erfc_live_action"
                value={formData.erfc_live_action}
                onChange={handleChange}
                placeholder="Transaction status"
              />
            </div>

            <div className="form-group full-width">
              <label>GTO Live Action</label>
              <input
                type="text"
                name="gto_live_action"
                value={formData.gto_live_action}
                onChange={handleChange}
                placeholder="Payment action"
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPaymentModal;
