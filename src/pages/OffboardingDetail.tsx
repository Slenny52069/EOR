import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  User, 
  Building, 
  Globe, 
  Calendar, 
  Clock,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
  Eye
} from 'lucide-react';
import { format } from 'date-fns';

// Mock data - reemplazará con datos reales de Supabase
const mockRequest = {
  id: '1',
  employee_full_name: 'Juan Pérez',
  customer_company_name: 'TechCorp',
  customer_id: 'cust-1',
  country_code: 'CO',
  termination_type: 'without_cause',
  last_working_day: new Date('2025-10-15'),
  status: 'in_progress',
  priority: 'high',
  created_at: new Date('2025-09-12'),
  updated_at: new Date('2025-09-11'),
  created_by_user: 'hr.manager@techcorp.com',
  disciplinary_process_done: null,
};

const mockEvents = [
  {
    id: '1',
    type: 'created',
    timestamp: new Date('2025-09-12T10:00:00Z'),
    description: 'Solicitud de offboarding creada',
    user: 'hr.manager@techcorp.com',
    payload: {},
  },
  {
    id: '2',
    type: 'n8n_dispatched',
    timestamp: new Date('2025-09-12T10:01:00Z'),
    description: 'Workflow n8n iniciado automáticamente',
    user: 'system',
    payload: { workflow_id: 'offboarding-001' },
  },
  {
    id: '3',
    type: 'state_changed',
    timestamp: new Date('2025-09-12T14:30:00Z'),
    description: 'Estado cambiado a "En Progreso"',
    user: 'admin@ontop.com',
    payload: { previous_status: 'new', new_status: 'in_progress' },
  },
  {
    id: '4',
    type: 'note_added',
    timestamp: new Date('2025-09-12T15:45:00Z'),
    description: 'Notificaciones enviadas a RR.HH. y TI',
    user: 'system',
    payload: { note: 'Equipos notificados exitosamente' },
  },
];

const statusLabels = {
  new: 'Nuevo',
  in_review: 'En Revisión',
  in_progress: 'En Progreso',
  on_hold: 'En Espera',
  completed: 'Completado',
  rejected: 'Rechazado',
  cancelled: 'Cancelado',
};

const terminationTypeLabels = {
  with_cause: 'Terminación con Causa',
  without_cause: 'Terminación sin Causa',
  trial_end: 'Fin de Periodo de Prueba',
};

const countryLabels: Record<string, string> = {
  CO: '🇨🇴 Colombia',
  AR: '🇦🇷 Argentina',
  MX: '🇲🇽 México',
  PE: '🇵🇪 Perú',
  CL: '🇨🇱 Chile',
  BR: '🇧🇷 Brasil',
  US: '🇺🇸 Estados Unidos',
};

const eventIcons = {
  created: CheckCircle2,
  n8n_dispatched: Clock,
  state_changed: AlertTriangle,
  note_added: MessageSquare,
};

const OffboardingDetail = () => {
  const { id } = useParams();
  const [request] = useState(mockRequest);
  const [events] = useState(mockEvents);

  const getStatusBadgeClassName = (status: string) => {
    const baseClasses = "font-medium";
    switch (status) {
      case 'new':
        return `${baseClasses} bg-[hsl(var(--status-new))] text-white`;
      case 'in_review':
        return `${baseClasses} bg-[hsl(var(--status-in-review))] text-white`;
      case 'in_progress':
        return `${baseClasses} bg-[hsl(var(--status-in-progress))] text-white`;
      case 'on_hold':
        return `${baseClasses} bg-[hsl(var(--status-on-hold))] text-white`;
      case 'completed':
        return `${baseClasses} bg-[hsl(var(--status-completed))] text-white`;
      default:
        return baseClasses;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Solicitud #{request.id}
              </h1>
              <p className="text-muted-foreground">
                Creada el {format(request.created_at, 'dd/MM/yyyy HH:mm')}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge className={getStatusBadgeClassName(request.status)}>
              {statusLabels[request.status as keyof typeof statusLabels]}
            </Badge>
            <span className="text-sm text-muted-foreground">
              Última actualización: {format(request.updated_at, 'dd/MM/yyyy HH:mm')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Información Principal */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Información del Empleado
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Nombre Completo
                    </label>
                    <p className="text-lg font-semibold">{request.employee_full_name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      País de Contratación
                    </label>
                    <p className="text-lg">{countryLabels[request.country_code]}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  Información de la Compañía
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Nombre de la Compañía
                  </label>
                  <p className="text-lg font-semibold">{request.customer_company_name}</p>
                </div>
                <div className="mt-4">
                  <label className="text-sm font-medium text-muted-foreground">
                    Solicitado por
                  </label>
                  <p className="text-lg">{request.created_by_user}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Detalles de la Terminación
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Tipo de Terminación
                    </label>
                    <p className="text-lg">{terminationTypeLabels[request.termination_type]}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Último Día Laboral
                    </label>
                    <p className="text-lg font-semibold">
                      {format(request.last_working_day, 'dd/MM/yyyy')}
                    </p>
                  </div>
                </div>
                
                {request.termination_type === 'with_cause' && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Proceso Disciplinario Previo
                    </label>
                    <p className="text-lg">
                      {request.disciplinary_process_done ? 'Sí' : 'No'}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Timeline de Eventos */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Timeline de Eventos
                </CardTitle>
                <CardDescription>
                  Historial de cambios y actualizaciones
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {events.map((event, index) => {
                    const IconComponent = eventIcons[event.type as keyof typeof eventIcons] || Eye;
                    return (
                      <div key={event.id} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                            <IconComponent className="h-4 w-4 text-primary" />
                          </div>
                          {index < events.length - 1 && (
                            <div className="h-8 w-px bg-border mt-2" />
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <p className="text-sm font-medium">{event.description}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                            <span>{format(event.timestamp, 'dd/MM HH:mm')}</span>
                            <span>•</span>
                            <span>{event.user}</span>
                          </div>
                          {event.payload && Object.keys(event.payload).length > 0 && (
                            <div className="mt-2 p-2 bg-muted/50 rounded text-xs">
                              <pre className="text-muted-foreground">
                                {JSON.stringify(event.payload, null, 2)}
                              </pre>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffboardingDetail;