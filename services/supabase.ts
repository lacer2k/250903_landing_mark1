
// This is a placeholder for the actual Supabase client library.
// In a real project, you would install it: `npm install @supabase/supabase-js`
// For this environment, we mock the client if credentials aren't present.
// @ts-nocheck - To allow Supabase library to be used without being explicitly imported if not available in dev env.
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { RegistrationData } from '../types';

// IMPORTANT: Assume SUPABASE_URL and SUPABASE_KEY are set in the environment variables.
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_KEY;

let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseAnonKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } catch(e) {
    console.error("Could not initialize Supabase client. Are you sure the library is available?", e);
  }
} else {
  console.warn("Supabase credentials not found in environment. Form submissions will be mocked.");
}

export const submitRegistration = async (data: RegistrationData): Promise<{ success: boolean; message: string }> => {
  if (!supabase) {
    // Mock a successful response for UI development if Supabase isn't configured
    console.log("Mocking Supabase submission:", data);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
    // To test error state, you can uncomment the next line
    // return { success: false, message: 'This is a mocked error.' };
    return { success: true, message: 'Registration successful! (Mocked)' };
  }

  // Assuming you have a table named 'registrations' in Supabase
  // with columns 'full_name', 'email', and 'phone_number'.
  const { error } = await supabase
    .from('registrations')
    .insert([
      { 
        full_name: data.fullName, 
        email: data.email, 
        phone_number: data.phoneNumber 
      }
    ]);

  if (error) {
    console.error('Supabase error:', error.message);
    return { success: false, message: `Submission failed: ${error.message}` };
  }

  return { success: true, message: 'You have been successfully registered!' };
};
