import { supabase } from '@/services/supabase';
import { Booking } from '@/types/tutoring';

export async function getBookings(): Promise<Booking[]> {
  const { data, error } = await supabase.from('bookings').select('*');
  if (error) throw error;
  return data;
}

export async function bookSession(input: { session_id: number; student_id: string; topic: string }) {
  const { error } = await supabase.from('bookings').insert(input);
  if (error) throw error;
}

export async function cancelBooking(id: number) {
  const { error } = await supabase.from('bookings').delete().eq('id', id);
  if (error) throw error;
}

export async function checkIn(id: number) {
  const { error } = await supabase.from('bookings').update({ checked_in: true }).eq('id', id);
  if (error) throw error;
}