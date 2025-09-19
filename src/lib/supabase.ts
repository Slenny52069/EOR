import { createClient } from '@supabase/supabase-js';

// Configuración de Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://mlvkrouydivvwrnterjh.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1sdmtyb3V5ZGl2dndybnRlcmpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgyMzMzODQsImV4cCI6MjA3MzgwOTM4NH0.u3FRe7EYf4N9LxXtyoxBWvdF1nPHdbA6S2wLkiLNGcg';

// Debug: Verificar variables de entorno
console.log('Supabase URL:', supabaseUrl);
console.log('Supabase Anon Key:', supabaseAnonKey ? 'Present' : 'Missing');
console.log('Environment variables loaded:', {
  VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
  VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY ? 'Present' : 'Missing'
});

// Crear cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Función para probar la conexión básica (sin tabla)
export const testBasicSupabaseConnection = async () => {
  try {
    console.log('=== BASIC SUPABASE TEST ===');
    console.log('URL:', supabaseUrl);
    console.log('Key present:', !!supabaseAnonKey);
    
    // Probar una consulta muy básica
    const { data, error } = await supabase
      .from('_supabase_migrations')
      .select('*')
      .limit(1);
    
    if (error) {
      console.error('Basic Supabase test failed:', error);
      return { success: false, error: error.message, details: error };
    }
    
    console.log('Basic Supabase test successful');
    return { success: true, data };
  } catch (error) {
    console.error('Basic Supabase test error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error',
      details: error 
    };
  }
};

// Tipos para la base de datos
export interface OffboardingRequest {
  id?: string;
  employee_full_name: string;
  customer_company_name: string;
  company_email: string;
  country_code: string;
  termination_type: 'with_cause' | 'without_cause' | 'trial_end';
  disciplinary_process_done?: boolean;
  last_working_day: string; // ISO date string
  notification_date: string; // ISO date string
  status?: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  created_at?: string;
  updated_at?: string;
}

// Función para probar la conexión
export const testSupabaseConnection = async () => {
  try {
    console.log('=== SUPABASE CONNECTION TEST ===');
    console.log('URL:', supabaseUrl);
    console.log('Key present:', !!supabaseAnonKey);
    console.log('Key length:', supabaseAnonKey?.length);
    console.log('Environment check:', {
      VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
      VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY ? 'Present' : 'Missing'
    });
    
    // Verificar si las credenciales son válidas
    if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
      throw new Error('Invalid Supabase URL - check environment variables');
    }
    
    if (!supabaseAnonKey || supabaseAnonKey === 'your-anon-key') {
      throw new Error('Invalid Supabase Anon Key - check environment variables');
    }
    
    console.log('Credentials look valid, testing connection...');
    
    // Probar una consulta simple
    const { data, error } = await supabase
      .from('offboarding_requests')
      .select('*')
      .limit(1);
    
    if (error) {
      console.error('Supabase query failed:', error);
      console.error('Error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      });
      return { success: false, error: error.message, details: error };
    }
    
    console.log('Supabase connection test successful, data:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Supabase connection test error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error',
      details: error 
    };
  }
};

// Funciones para manejar los datos
export const offboardingService = {
  // Crear nueva solicitud de offboarding
  async createOffboardingRequest(data: Omit<OffboardingRequest, 'id' | 'created_at' | 'updated_at'>) {
    try {
      const { data: result, error } = await supabase
        .from('offboarding_requests')
        .insert([{
          ...data,
          status: 'pending',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single();

      if (error) {
        throw error;
      }

      return result;
    } catch (error) {
      console.error('Error creating offboarding request:', error);
      throw error;
    }
  },

  // Obtener todas las solicitudes
  async getOffboardingRequests() {
    try {
      const { data, error } = await supabase
        .from('offboarding_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error fetching offboarding requests:', error);
      throw error;
    }
  },

  // Obtener una solicitud por ID
  async getOffboardingRequest(id: string) {
    try {
      const { data, error } = await supabase
        .from('offboarding_requests')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error fetching offboarding request:', error);
      throw error;
    }
  },

  // Actualizar estado de una solicitud
  async updateOffboardingRequestStatus(id: string, status: OffboardingRequest['status']) {
    try {
      const { data, error } = await supabase
        .from('offboarding_requests')
        .update({ 
          status,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error updating offboarding request:', error);
      throw error;
    }
  }
};
