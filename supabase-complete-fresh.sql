-- Complete Fresh Payment Register Database Setup for Supabase
-- Delete all previous tables and start fresh
-- Run this entire script in Supabase SQL Editor

-- Drop all existing tables and policies if they exist
DROP TABLE IF EXISTS payment_data CASCADE;
DROP TABLE IF EXISTS retention_summary CASCADE;
DROP TABLE IF EXISTS advance_payment_summary CASCADE;
DROP TABLE IF EXISTS ipa_summary CASCADE;
DROP TABLE IF EXISTS project_details CASCADE;

-- Create project_details table
CREATE TABLE project_details (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_code VARCHAR(50) NOT NULL,
  project_number VARCHAR(20) NOT NULL,
  contractor VARCHAR(100) NOT NULL,
  contract_date DATE NOT NULL,
  register_code VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create ipa_summary table
CREATE TABLE ipa_summary (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES project_details(id) ON DELETE CASCADE,
  original_contract_value DECIMAL(15, 2) NOT NULL,
  revised_contract_value DECIMAL(15, 2) NOT NULL,
  under_review DECIMAL(15, 2) DEFAULT 0,
  submitted_on_aconex DECIMAL(15, 2) DEFAULT 0,
  approved_via_aconex DECIMAL(15, 2) DEFAULT 0,
  received DECIMAL(15, 2) DEFAULT 0,
  total_work_done DECIMAL(15, 2) DEFAULT 0,
  balance_work_done DECIMAL(15, 2) DEFAULT 0,
  percent_work_done DECIMAL(5, 2) DEFAULT 0,
  percent_balance_work_done DECIMAL(5, 2) DEFAULT 0,
  percent_submitted_on_aconex DECIMAL(5, 2) DEFAULT 0,
  percent_approved_via_aconex DECIMAL(5, 2) DEFAULT 0,
  percent_received DECIMAL(5, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create advance_payment_summary table
CREATE TABLE advance_payment_summary (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES project_details(id) ON DELETE CASCADE,
  advance_payment DECIMAL(15, 2) NOT NULL,
  percent_advance_payment DECIMAL(5, 2) DEFAULT 0,
  deducted_till_date DECIMAL(15, 2) DEFAULT 0,
  percent_deducted_till_date DECIMAL(5, 2) DEFAULT 0,
  balance DECIMAL(15, 2) DEFAULT 0,
  percent_balance DECIMAL(5, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create retention_summary table
CREATE TABLE retention_summary (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES project_details(id) ON DELETE CASCADE,
  total_retention DECIMAL(15, 2) NOT NULL,
  percent_total_retention DECIMAL(5, 2) DEFAULT 0,
  deducted_till_date DECIMAL(15, 2) DEFAULT 0,
  percent_deducted_till_date DECIMAL(5, 2) DEFAULT 0,
  balance DECIMAL(15, 2) DEFAULT 0,
  percent_balance DECIMAL(5, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create payment_data table
CREATE TABLE payment_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES project_details(id) ON DELETE CASCADE,
  no VARCHAR(20) NOT NULL,
  claim_for_month TEXT NOT NULL,
  gross_certified_work DECIMAL(15, 2) NOT NULL,
  advance_payment_recovery DECIMAL(15, 2) DEFAULT 0,
  less_retention DECIMAL(15, 2) DEFAULT 0,
  vat_recovery_advance_payment DECIMAL(15, 2) DEFAULT 0,
  vat15 DECIMAL(15, 2) DEFAULT 0,
  net_payment_certificate DECIMAL(15, 2) NOT NULL,
  submitted_date VARCHAR(20),
  tax_invoice_date VARCHAR(20),
  payment_status VARCHAR(50),
  status VARCHAR(50),
  erfc_live_action TEXT,
  gto_live_action TEXT,
  sort_order INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create indexes for better performance
CREATE INDEX idx_payment_data_project_id ON payment_data(project_id);
CREATE INDEX idx_payment_data_sort_order ON payment_data(sort_order);
CREATE INDEX idx_ipa_summary_project_id ON ipa_summary(project_id);
CREATE INDEX idx_advance_payment_summary_project_id ON advance_payment_summary(project_id);
CREATE INDEX idx_retention_summary_project_id ON retention_summary(project_id);

-- Enable Row Level Security (RLS)
ALTER TABLE project_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipa_summary ENABLE ROW LEVEL SECURITY;
ALTER TABLE advance_payment_summary ENABLE ROW LEVEL SECURITY;
ALTER TABLE retention_summary ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_data ENABLE ROW LEVEL SECURITY;

-- Create policies for FULL CRUD access on all tables
-- Project Details
CREATE POLICY "Allow all SELECT on project_details" ON project_details FOR SELECT USING (true);
CREATE POLICY "Allow all INSERT on project_details" ON project_details FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all UPDATE on project_details" ON project_details FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow all DELETE on project_details" ON project_details FOR DELETE USING (true);

-- IPA Summary
CREATE POLICY "Allow all SELECT on ipa_summary" ON ipa_summary FOR SELECT USING (true);
CREATE POLICY "Allow all INSERT on ipa_summary" ON ipa_summary FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all UPDATE on ipa_summary" ON ipa_summary FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow all DELETE on ipa_summary" ON ipa_summary FOR DELETE USING (true);

-- Advance Payment Summary
CREATE POLICY "Allow all SELECT on advance_payment_summary" ON advance_payment_summary FOR SELECT USING (true);
CREATE POLICY "Allow all INSERT on advance_payment_summary" ON advance_payment_summary FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all UPDATE on advance_payment_summary" ON advance_payment_summary FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow all DELETE on advance_payment_summary" ON advance_payment_summary FOR DELETE USING (true);

-- Retention Summary
CREATE POLICY "Allow all SELECT on retention_summary" ON retention_summary FOR SELECT USING (true);
CREATE POLICY "Allow all INSERT on retention_summary" ON retention_summary FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all UPDATE on retention_summary" ON retention_summary FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow all DELETE on retention_summary" ON retention_summary FOR DELETE USING (true);

-- Payment Data (MOST IMPORTANT - enables Create/Delete payments)
CREATE POLICY "Allow all SELECT on payment_data" ON payment_data FOR SELECT USING (true);
CREATE POLICY "Allow all INSERT on payment_data" ON payment_data FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all UPDATE on payment_data" ON payment_data FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow all DELETE on payment_data" ON payment_data FOR DELETE USING (true);

-- Insert sample data
INSERT INTO project_details (project_code, project_number, contractor, contract_date, register_code)
VALUES ('RDE-HW2C05', '5020', 'First Fix', '2023-09-20', 'PAYMENT REGISTER-HW2C05');

-- Get the project_id and insert related data
DO $$
DECLARE
  v_project_id UUID;
BEGIN
  SELECT id INTO v_project_id FROM project_details WHERE project_code = 'RDE-HW2C05' LIMIT 1;

  -- Insert IPA Summary
  INSERT INTO ipa_summary (
    project_id, original_contract_value, revised_contract_value, under_review,
    submitted_on_aconex, approved_via_aconex, received, total_work_done,
    balance_work_done, percent_work_done, percent_balance_work_done,
    percent_submitted_on_aconex, percent_approved_via_aconex, percent_received
  ) VALUES (
    v_project_id, 217501556.12, 232708408.66, 0,
    9837424.54, 18065054.06, 155265113.79, 183107592.39,
    49600816.27, 78.69, 21.31, 4.23, 7.74, 66.72
  );

  -- Insert Advance Payment Summary
  INSERT INTO advance_payment_summary (
    project_id, advance_payment, percent_advance_payment,
    deducted_till_date, percent_deducted_till_date,
    balance, percent_balance
  ) VALUES (
    v_project_id, 65250466.83, 32,
    54211168.65, 83.08,
    11039298.18, 16.92
  );

  -- Insert Retention Summary
  INSERT INTO retention_summary (
    project_id, total_retention, percent_total_retention,
    deducted_till_date, percent_deducted_till_date,
    balance, percent_balance
  ) VALUES (
    v_project_id, 11633420.43, 5.00,
    8663508.37, 74.48,
    2971912.06, 25.54
  );

  -- Insert Payment Data (5 sample records)
  INSERT INTO payment_data (
    project_id, no, claim_for_month, gross_certified_work, advance_payment_recovery,
    less_retention, vat_recovery_advance_payment, vat15, net_payment_certificate,
    submitted_date, tax_invoice_date, payment_status, status, erfc_live_action, gto_live_action, sort_order
  ) VALUES
    (v_project_id, 'AP01', 'Adv Payment Invoice', 43800311.22, 0, 0, 0, 6525046.68, 43800311.22, '23/11/23', '12/04/23', 'Paid', 'Received', 'Transaction Received', 'Transaction Placed', 1),
    (v_project_id, 'AP02', 'Adv Payment Invoice 2', 21750155.61, 0, 0, 0, 3262523.34, 21750155.61, '20/11/24', '22/11/24', 'Paid', 'Received', 'Transaction Received', 'Transaction Placed', 2),
    (v_project_id, 'IPA 1', 'Sept 20th 2023 — Dec 25th 2023', 2671831.80, -514366.36, -257183.98, -77154.95, 385774.77, 2108902.08, '14/12/23', '22/01/24', 'Paid', 'Received', 'Transaction Received', 'Transaction Placed', 3),
    (v_project_id, 'IPA 2', 'Dec 26th 2023 — Jan 25th 2024', 1727779.48, -345555.90, -172777.96, -51833.38, 259166.92, 1416777.07, '30/01/24', '24/03/24', 'Paid', 'Received', 'Transaction Received', 'Transaction Placed', 4),
    (v_project_id, 'IPA 3', 'Jan 26th 2024 — Feb 25th 2024', 1363441.89, -272688.38, -136344.09, -40903.26, 204516.28, 1118022.35, '28/04/24', '04/12/24', 'Paid', 'Received', 'Transaction Received', 'Transaction Placed', 5);

END $$;
