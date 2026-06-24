/// <reference types="vite/client" />
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { OrderDetails } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

/**
 * SQL script for the user to create the orders table in their Supabase SQL editor:
 * 
 * create table orders (
 *   id text primary key,
 *   customer_name text not null,
 *   phone text not null,
 *   address text,
 *   order_type text not null,
 *   payment_method text not null,
 *   payment_completed boolean default false,
 *   instructions text,
 *   total_amount numeric not null,
 *   items jsonb not null,
 *   created_at timestamp with time zone default timezone('utc'::text, now()) not null
 * );
 */

/**
 * Save order to Supabase orders table
 */
export async function saveOrderToSupabase(order: OrderDetails): Promise<{ success: boolean; error?: any }> {
  if (!supabase) return { success: false, error: 'Supabase not configured' };
  try {
    const { data, error } = await supabase
      .from('orders')
      .insert([
        {
          id: order.orderId,
          customer_name: order.name,
          phone: order.phone,
          address: order.address,
          order_type: order.orderType,
          payment_method: order.paymentMethod,
          payment_completed: order.paymentCompleted,
          instructions: order.instructions,
          total_amount: order.total,
          items: order.items, // Saves the full customized cart items list as JSON
        }
      ]);

    if (error) {
      console.error('Supabase save order error:', error);
      return { success: false, error };
    }

    return { success: true };
  } catch (err) {
    console.error('Failed to save order to Supabase:', err);
    return { success: false, error: err };
  }
}

/**
 * Fetch orders from Supabase (to show customer's order history)
 */
export async function fetchOrdersFromSupabase(): Promise<OrderDetails[]> {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Supabase fetch orders error:', error);
      return [];
    }

    if (!data) return [];

    // Map DB columns back to client interface
    return data.map((row: any) => ({
      orderId: row.id,
      name: row.customer_name,
      phone: row.phone,
      address: row.address,
      orderType: row.order_type,
      paymentMethod: row.payment_method,
      paymentCompleted: row.payment_completed,
      instructions: row.instructions,
      total: Number(row.total_amount),
      items: row.items,
      timestamp: row.created_at ? new Date(row.created_at).toLocaleString() : row.timestamp,
    }));
  } catch (err) {
    console.error('Failed to fetch orders from Supabase:', err);
    return [];
  }
}
