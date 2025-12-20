import { supabase } from '../lib/supabase';

export const paymentService = {
  async getProjectDetails() {
    const { data, error } = await supabase
      .from('project_details')
      .select('*')
      .limit(1)
      .single();

    if (error) throw error;

    // Convert snake_case to camelCase
    return {
      projectCode: data.project_code,
      projectNumber: data.project_number,
      contractor: data.contractor,
      contractDate: new Date(data.contract_date).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).replace(/ /g, '-'),
      registerCode: data.register_code
    };
  },

  async getIPASummary() {
    const { data, error } = await supabase
      .from('ipa_summary')
      .select('*')
      .limit(1)
      .single();

    if (error) throw error;

    return {
      originalContractValue: parseFloat(data.original_contract_value),
      revisedContractValue: parseFloat(data.revised_contract_value),
      underReview: parseFloat(data.under_review),
      submittedOnAconex: parseFloat(data.submitted_on_aconex),
      approvedViaAconex: parseFloat(data.approved_via_aconex),
      received: parseFloat(data.received),
      totalWorkDone: parseFloat(data.total_work_done),
      balanceWorkDone: parseFloat(data.balance_work_done),
      percentWorkDone: parseFloat(data.percent_work_done),
      percentBalanceWorkDone: parseFloat(data.percent_balance_work_done),
      percentSubmittedOnAconex: parseFloat(data.percent_submitted_on_aconex),
      percentApprovedViaAconex: parseFloat(data.percent_approved_via_aconex),
      percentReceived: parseFloat(data.percent_received)
    };
  },

  async getAdvancePaymentSummary() {
    const { data, error } = await supabase
      .from('advance_payment_summary')
      .select('*')
      .limit(1)
      .single();

    if (error) throw error;

    return {
      advancePayment: parseFloat(data.advance_payment),
      percentAdvancePayment: parseFloat(data.percent_advance_payment),
      deductedTillDate: parseFloat(data.deducted_till_date),
      percentDeductedTillDate: parseFloat(data.percent_deducted_till_date),
      balance: parseFloat(data.balance),
      percentBalance: parseFloat(data.percent_balance)
    };
  },

  async getRetentionSummary() {
    const { data, error } = await supabase
      .from('retention_summary')
      .select('*')
      .limit(1)
      .single();

    if (error) throw error;

    return {
      totalRetention: parseFloat(data.total_retention),
      percentTotalRetention: parseFloat(data.percent_total_retention),
      deductedTillDate: parseFloat(data.deducted_till_date),
      percentDeductedTillDate: parseFloat(data.percent_deducted_till_date),
      balance: parseFloat(data.balance),
      percentBalance: parseFloat(data.percent_balance)
    };
  },

  async getPaymentData() {
    const { data, error } = await supabase
      .from('payment_data')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) throw error;

    return data.map(item => ({
      no: item.no,
      claimForMonth: item.claim_for_month,
      grossCertifiedWork: parseFloat(item.gross_certified_work),
      advancePaymentRecovery: parseFloat(item.advance_payment_recovery),
      lessRetention: parseFloat(item.less_retention),
      vatRecoveryAdvancePayment: parseFloat(item.vat_recovery_advance_payment),
      vat15: parseFloat(item.vat15),
      netPaymentCertificate: parseFloat(item.net_payment_certificate),
      submittedDate: item.submitted_date,
      taxInvoiceDate: item.tax_invoice_date,
      paymentStatus: item.payment_status,
      status: item.status,
      erfcLiveAction: item.erfc_live_action,
      gtoLiveAction: item.gto_live_action
    }));
  },

  async getAllData() {
    try {
      const [
        projectDetails,
        ipaSummary,
        advancePaymentSummary,
        retentionSummary,
        paymentData
      ] = await Promise.all([
        this.getProjectDetails(),
        this.getIPASummary(),
        this.getAdvancePaymentSummary(),
        this.getRetentionSummary(),
        this.getPaymentData()
      ]);

      return {
        projectDetails,
        ipaSummary,
        advancePaymentSummary,
        retentionSummary,
        paymentData
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      throw error;
    }
  }
};
