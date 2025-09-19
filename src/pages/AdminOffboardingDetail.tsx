import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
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
  Eye,
  Send,
  RotateCcw,
  Settings
} from 'lucide-react';
import { format } from 'date-fns';

type OffboardingEvent = 
  | { id: string; type: 'created' | 'updated'; timestamp: Date; description: string; user: string; payload: { workflow_id?: string } }
  | { id: string; type: 'n8n_dispatched'; timestamp: Date; description: string; user: string; payload: { workflow_id: string; trigger?: string } }
  | { id: string; type: 'state_changed'; timestamp: Date; description: string; user: string; payload: { previous_status: string; new_status: string; note?: string } }
  | { id: string; type: 'note_added'; timestamp: Date; description: string; user: string; payload: { note: string } };

// Extender mock data con más detalles para admin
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
  n8n_workflow_id: 'offboarding-wf-001',
};

const mockEvents: OffboardingEvent[] = [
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
    payload: { workflow_id: 'offboarding-wf-001' },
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

const statusOptions = [
  { value: 'new', label: 'Nuevo' },
  { value: 'in_review', label: 'En Revisión' },
  { value: 'in_progress', label: 'En Progreso' },
  { value: 'on_hold', label: 'En Espera' },
  { value: 'completed', label: 'Completado' },
  { value: 'rejected', label: 'Rechazado' },
  { value: 'cancelled', label: 'Cancelado' },
];

const priorityOptions = [
  { value: 'low', label: 'Baja' },
  { value: 'medium', label: 'Media' },
  { value: 'high', label: 'Alta' },
];

const AdminOffboardingDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [request, setRequest] = useState(mockRequest);
  const [events, setEvents] = useState<OffboardingEvent[]>(mockEvents);
  const [newStatus, setNewStatus] = useState(request.status);
  const [newPriority, setNewPriority] = useState(request.priority);
  const [note, setNote] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusUpdate = async () => {
    setIsUpdating(true);
    try {
      // Aquí se integrará con Supabase y n8n
      const updatedRequest = { 
        ...request, 
        status: newStatus, 
        priority: newPriority,
        updated_at: new Date()
      };
      
      setRequest(updatedRequest);
      
      // Agregar evento al timeline
      const newEvent = {
        id: (events.length + 1).toString(),
        type: 'state_changed' as const,
        timestamp: new Date(),
        description: `Estado cambiado a "${statusOptions.find(s => s.value === newStatus)?.label}" por admin`,
        user: 'admin@ontop.com',
        payload: { 
          previous_status: request.status, 
          new_status: newStatus,
          note: note || undefined
        },
      };
      
      setEvents([newEvent, ...events]);
      setNote('');
      
      toast({
        title: 'Estado actualizado',
        description: 'La solicitud ha sido actualizada exitosamente.',
      });
      
    } catch (error) {
      toast({
        title: 'Error',
        description: 'No se pudo actualizar el estado.',
        variant: 'destructive',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRetriggerN8n = async () => {
    setIsUpdating(true);
    try {
      // Aquí se reenviaría a n8n
      const newEvent = {
        id: (events.length + 1).toString(),
        type: 'n8n_dispatched' as const,
        timestamp: new Date(),
        description: 'Workflow n8n reenviado manualmente',
        user: 'admin@ontop.com',
        payload: { workflow_id: request.n8n_workflow_id, trigger: 'manual_retry' },
      };
      
      setEvents([newEvent, ...events]);
      
      toast({
        title: 'Workflow reenviado',
        description: 'El workflow de n8n ha sido ejecutado nuevamente.',
      });
      
    } catch (error) {
      toast({
        title: 'Error',
        description: 'No se pudo reenviar el workflow.',
        variant: 'destructive',
      });
    } finally {
      setIsUpdating(false);
    }
  };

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

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/admin">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver al Panel
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Admin - Solicitud #{request.id}
              </h1>
              <p className="text-muted-foreground">
                Gestión avanzada de la solicitud de offboarding
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge className={getStatusBadgeClassName(request.status)}>
              {statusOptions.find(s => s.value === request.status)?.label}
            </Badge>
            <Badge variant="outline">
              Prioridad: {priorityOptions.find(p => p.value === request.priority)?.label}
            </Badge>
            <span className="text-sm text-muted-foreground">
              ID Workflow n8n: {request.n8n_workflow_id}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Información Principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Datos del formulario original */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Datos de la Solicitud
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Empleado
                    </label>
                    <p className="text-lg font-semibold">{request.employee_full_name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Compañía Cliente
                    </label>
                    <p className="text-lg font-semibold">{request.customer_company_name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      País
                    </label>
                    <p className="text-lg">{countryLabels[request.country_code]}</p>
                  </div>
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
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Solicitado por
                    </label>
                    <p className="text-lg">{request.created_by_user}</p>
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

            {/* Acciones de administración */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Acciones de Administración
                </CardTitle>
                <CardDescription>
                  Actualizar estado, prioridad y gestionar el workflow
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="status">Estado</Label>
                    <Select value={newStatus} onValueChange={setNewStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="priority">Prioridad</Label>
                    <Select value={newPriority} onValueChange={setNewPriority}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {priorityOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="note">Nota (opcional)</Label>
                  <Textarea
                    id="note"
                    placeholder="Agregar una nota sobre esta actualización..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={handleStatusUpdate} 
                    disabled={isUpdating}
                    className="flex items-center gap-2"
                  >
                    <Send className="h-4 w-4" />
                    {isUpdating ? 'Actualizando...' : 'Actualizar Estado'}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onClick={handleRetriggerN8n} 
                    disabled={isUpdating}
                    className="flex items-center gap-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reenviar a n8n
                  </Button>
                </div>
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
                  Historial completo de la solicitud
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

export default AdminOffboardingDetail;