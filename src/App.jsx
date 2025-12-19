import React from 'react';
import ProjectHeader from './components/ProjectHeader';
import IPASummary from './components/IPASummary';
import AdvancePaymentSummary from './components/AdvancePaymentSummary';
import RetentionSummary from './components/RetentionSummary';
import Charts from './components/Charts';
import PaymentTable from './components/PaymentTable';
import { projectDetails, ipaSummary, advancePaymentSummary, retentionSummary, paymentData } from './data/paymentData';

function App() {
  return (
    <div className="app-container">
      <ProjectHeader projectDetails={projectDetails} />

      <div className="dashboard-container">
        <div className="left-section">
          <IPASummary data={ipaSummary} />
        </div>

        <div className="right-section">
          <AdvancePaymentSummary data={advancePaymentSummary} />
          <RetentionSummary data={retentionSummary} />
        </div>
      </div>

      <Charts ipaSummary={ipaSummary} paymentData={paymentData} />

      <div className="table-section">
        <PaymentTable data={paymentData} />
      </div>

      <footer className="app-footer">
        <p>© 2025 RESEA Global. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
