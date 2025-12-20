# Supabase Setup Guide

This guide will help you set up the Supabase database for the Payment Register application.

## Prerequisites

- A Supabase account (https://supabase.com)
- Project ID: `ghtrrmqtvbxfqthsumuh`
- Supabase URL: `https://ghtrrmqtvbxfqthsumuh.supabase.co`

## Step 1: Access Your Supabase Project

1. Go to https://supabase.com and sign in
2. Open your project: `hashu387-ship-it's Project`
3. Navigate to the SQL Editor

## Step 2: Run the Database Schema

1. In the Supabase Dashboard, click on **SQL Editor** in the left sidebar
2. Click **New Query**
3. Copy the entire contents of `supabase-schema.sql` file
4. Paste it into the SQL Editor
5. Click **Run** to execute the schema

This will create:
- **Tables**: `project_details`, `ipa_summary`, `advance_payment_summary`, `retention_summary`, `payment_data`
- **Indexes**: For optimized queries
- **Row Level Security (RLS)**: With public read access policies
- **Sample Data**: Initial data from your payment register

## Step 3: Verify Environment Variables

The `.env` file has already been created with your credentials:

```env
VITE_SUPABASE_URL=https://ghtrrmqtvbxfqthsumuh.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_eGaUNV3nr29BE9dAPJDgeQ_1P6kwWEo
```

**⚠️ Important**: Never commit the `.env` file to version control. It's already included in `.gitignore`.

## Step 4: Test the Connection

1. Restart your development server if it's running:
   ```bash
   npm run dev
   ```

2. Open the application in your browser
3. You should see data loading from Supabase
4. If there's a connection error, the app will fall back to sample data and display a warning banner

## Database Schema Overview

### Tables

1. **project_details**
   - Stores project information (code, contractor, dates)

2. **ipa_summary**
   - IPA summary statistics and percentages

3. **advance_payment_summary**
   - Advance payment tracking

4. **retention_summary**
   - Retention payment tracking

5. **payment_data**
   - Individual payment records (AP and IPA entries)

### Relationships

All summary tables and payment data are linked to `project_details` via `project_id` foreign key with CASCADE delete.

## Adding More Data

To add more payment records via the Supabase Dashboard:

1. Go to **Table Editor** in Supabase
2. Select `payment_data` table
3. Click **Insert row**
4. Fill in the details and save

Or use SQL:

```sql
INSERT INTO payment_data (
  project_id,
  no,
  claim_for_month,
  gross_certified_work,
  -- ... other fields
  sort_order
) VALUES (
  (SELECT id FROM project_details LIMIT 1),
  'IPA 25',
  'Nov 26th 2025 — Dec 25th 2025',
  9500000.00,
  -- ... other values
  25
);
```

## Security Notes

- Row Level Security (RLS) is enabled on all tables
- Current policies allow public read access
- For production, you should:
  - Add authentication
  - Restrict write access to authenticated users
  - Add user-specific RLS policies

## Troubleshooting

### "Could not connect to database" error

1. Check your internet connection
2. Verify the Supabase URL and API key in `.env`
3. Check if your Supabase project is active
4. Check the browser console for detailed error messages

### Tables not found

1. Ensure you ran the `supabase-schema.sql` in the SQL Editor
2. Check the SQL Editor output for any errors
3. Verify tables exist in **Table Editor**

### Data not showing

1. Check if data was inserted successfully
2. Verify project_id relationships
3. Check browser console for errors
4. Use Supabase **Table Editor** to manually verify data

## Support

For Supabase-specific issues:
- Supabase Documentation: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com

For application issues:
- Check the browser console
- Review the React component error messages
- Verify API calls in the Network tab
