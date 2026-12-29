import { supabase } from '@/services/supabase';
import { TutorSession } from '@/types/tutoring';

export async function getSessions(): Promise<TutorSession[]> {
  const { data, error } = await supabase.from('sessions').select('*').order('id');
  if (error) {
    console.log('SESSIONS ERROR:', error.message);
    throw error;
  }
  return data;
}