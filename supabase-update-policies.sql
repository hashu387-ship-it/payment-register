-- Update Supabase Row Level Security Policies to Enable CRUD Operations

-- Drop existing read-only policies
DROP POLICY IF EXISTS "Enable read access for all users" ON payment_data;

-- Create new policies for full CRUD access on payment_data
CREATE POLICY "Enable read access for all users" ON payment_data FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON payment_data FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update access for all users" ON payment_data FOR UPDATE USING (true);
CREATE POLICY "Enable delete access for all users" ON payment_data FOR DELETE USING (true);

-- Note: For production, you should replace 'true' with proper authentication checks
-- Example for authenticated users only:
-- CREATE POLICY "Enable insert for authenticated users" ON payment_data
--   FOR INSERT WITH CHECK (auth.role() = 'authenticated');
