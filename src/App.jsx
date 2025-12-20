import React, { useState, useEffect } from 'react';
import ProjectHeader from './components/ProjectHeader';
import IPASummary from './components/IPASummary';
import AdvancePaymentSummary from './components/AdvancePaymentSummary';
import RetentionSummary from './components/RetentionSummary';
import Charts from './components/Charts';
import PaymentTable from './components/PaymentTable';
import { paymentService } from './services/paymentService';
import { projectDetails as fallbackProjectDetails, ipaSummary as fallbackIpaSummary, advancePaymentSummary as fallbackAdvancePaymentSummary, retentionSummary as fallbackRetentionSummary, paymentData as fallbackPaymentData } from './data/paymentData';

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

  useEffect(() => {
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
        // Fall back to static data on error
        setUseSupabase(false);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [useSupabase]);

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading payment register data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {error && (
        <div className="error-banner">
          <p>⚠️ Could not connect to database. Showing sample data. Error: {error}</p>
        </div>
      )}

      <ProjectHeader projectDetails={data.projectDetails} />

      <div className="dashboard-container">
        <div className="left-section">
          <IPASummary data={data.ipaSummary} />
        </div>

        <div className="right-section">
          <AdvancePaymentSummary data={data.advancePaymentSummary} />
          <RetentionSummary data={data.retentionSummary} />
        </div>
      </div>

      <Charts ipaSummary={data.ipaSummary} paymentData={data.paymentData} />

      <div className="table-section">
        <PaymentTable data={data.paymentData} />
      </div>

      <footer className="app-footer">
        <p>© 2025 RESEA Global. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
