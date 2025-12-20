import { supabase } from '../lib/supabase';

export const paymentCRUD = {
  // Create new payment
  async createPayment(paymentData) {
    try {
      // Get the project_id
      const { data: project, error: projectError } = await supabase
        .from('project_details')
        .select('id')
        .limit(1)
        .single();

      if (projectError) throw projectError;

      // Get max sort_order
      const { data: maxSort, error: sortError } = await supabase
        .from('payment_data')
        .select('sort_order')
        .order('sort_order', { ascending: false })
        .limit(1)
        .single();

      const nextSortOrder = (maxSort?.sort_order || 0) + 1;

      const { data, error } = await supabase
        .from('payment_data')
        .insert([{
          project_id: project.id,
          ...paymentData,
          sort_order: nextSortOrder
        }])
        .select();

      if (error) throw error;
      return data[0];
    } catch (error) {
      console.error('Error creating payment:', error);
      throw error;
    }
  },

  // Update payment
  async updatePayment(id, paymentData) {
    try {
      const { data, error } = await supabase
        .from('payment_data')
        .update(paymentData)
        .eq('id', id)
        .select();

      if (error) throw error;
      return data[0];
    } catch (error) {
      console.error('Error updating payment:', error);
      throw error;
    }
  },

  // Delete payment
  async deletePayment(id) {
    try {
      const { error } = await supabase
        .from('payment_data')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error deleting payment:', error);
      throw error;
    }
  },

  // Get single payment
  async getPayment(id) {
    try {
      const { data, error } = await supabase
        .from('payment_data')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching payment:', error);
      throw error;
    }
  }
};
