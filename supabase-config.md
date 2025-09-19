# Configuración de Supabase

Para conectar tu proyecto con Supabase, necesitas configurar las siguientes variables de entorno:

## 1. Crear archivo de variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto con el siguiente contenido:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## 2. Obtener las credenciales de Supabase

1. Ve a [https://supabase.com](https://supabase.com)
2. Crea un nuevo proyecto o selecciona uno existente
3. Ve a **Settings** > **API**
4. Copia:
   - **Project URL** (para `VITE_SUPABASE_URL`)
   - **anon/public key** (para `VITE_SUPABASE_ANON_KEY`)

## 3. Configurar la base de datos

Ejecuta el siguiente SQL en el editor SQL de Supabase para crear la tabla necesaria:

```sql
-- Crear tabla para solicitudes de offboarding
CREATE TABLE offboarding_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  employee_full_name TEXT NOT NULL,
  customer_company_name TEXT NOT NULL,
  company_email TEXT NOT NULL,
  country_code TEXT NOT NULL,
  termination_type TEXT NOT NULL CHECK (termination_type IN ('with_cause', 'without_cause', 'trial_end')),
  disciplinary_process_done BOOLEAN,
  last_working_day TIMESTAMPTZ NOT NULL,
  notification_date TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Crear índices para mejor rendimiento
CREATE INDEX idx_offboarding_requests_status ON offboarding_requests(status);
CREATE INDEX idx_offboarding_requests_created_at ON offboarding_requests(created_at);
CREATE INDEX idx_offboarding_requests_company_email ON offboarding_requests(company_email);

-- Habilitar Row Level Security (RLS)
ALTER TABLE offboarding_requests ENABLE ROW LEVEL SECURITY;

-- Crear política para permitir inserción de nuevas solicitudes
CREATE POLICY "Allow insert for offboarding requests" ON offboarding_requests
  FOR INSERT WITH CHECK (true);

-- Crear política para permitir lectura de todas las solicitudes
CREATE POLICY "Allow read for offboarding requests" ON offboarding_requests
  FOR SELECT USING (true);

-- Crear política para permitir actualización de solicitudes
CREATE POLICY "Allow update for offboarding requests" ON offboarding_requests
  FOR UPDATE USING (true);
```

## 4. Reiniciar el servidor de desarrollo

Después de configurar las variables de entorno, reinicia tu servidor de desarrollo:

```bash
npm run dev
```

¡Listo! Tu aplicación ahora estará conectada con Supabase y podrá guardar los datos del formulario.
