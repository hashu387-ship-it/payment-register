-- Update Supabase Row Level Security Policies to Enable CRUD Operations
-- Run this in Supabase SQL Editor

-- First, drop all existing policies on payment_data
DROP POLICY IF EXISTS "Enable read access for all users" ON payment_data;
DROP POLICY IF EXISTS "Enable insert access for all users" ON payment_data;
DROP POLICY IF EXISTS "Enable update access for all users" ON payment_data;
DROP POLICY IF EXISTS "Enable delete access for all users" ON payment_data;

-- Create new policies for full CRUD access
CREATE POLICY "Allow all SELECT" ON payment_data FOR SELECT USING (true);
CREATE POLICY "Allow all INSERT" ON payment_data FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all UPDATE" ON payment_data FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow all DELETE" ON payment_data FOR DELETE USING (true);

-- Verify RLS is enabled (it should already be from initial setup)
ALTER TABLE payment_data ENABLE ROW LEVEL SECURITY;
