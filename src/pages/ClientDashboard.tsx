import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { CalendarIcon, Plus, Search, Filter, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

// Mock data - esto se reemplazará con datos reales de Supabase
const mockRequests = [
  {
    id: '1',
    employee_full_name: 'Juan Pérez',
    customer_company_name: 'TechCorp',
    country_code: 'CO',
    termination_type: 'without_cause',
    last_working_day: new Date('2025-10-15'),
    status: 'new',
    created_at: new Date('2025-09-12'),
    updated_at: new Date('2025-09-12'),
  },
  {
    id: '2',
    employee_full_name: 'María González',
    customer_company_name: 'InnovateAR',
    country_code: 'AR',
    termination_type: 'with_cause',
    last_working_day: new Date('2025-10-20'),
    status: 'in_progress',
    created_at: new Date('2025-09-10'),
    updated_at: new Date('2025-09-11'),
  },
  {
    id: '3',
    employee_full_name: 'Carlos Rodríguez',
    customer_company_name: 'StartupMX',
    country_code: 'MX',
    termination_type: 'trial_end',
    last_working_day: new Date('2025-09-30'),
    status: 'completed',
    created_at: new Date('2025-09-01'),
    updated_at: new Date('2025-09-05'),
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

const statusVariants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  new: 'default',
  in_review: 'secondary',
  in_progress: 'secondary',
  on_hold: 'destructive',
  completed: 'outline',
  rejected: 'destructive',
  cancelled: 'outline',
};

const terminationTypeLabels = {
  with_cause: 'Con Causa',
  without_cause: 'Sin Causa',
  trial_end: 'Fin de Prueba',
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

const ClientDashboard = () => {
  const [requests, setRequests] = useState(mockRequests);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRequests = requests.filter((request) => {
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesSearch = 
      request.employee_full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.customer_company_name.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  const getStatusBadgeClassName = (status: string) => {
    const baseClasses = "font-medium";
    switch (status) {
      case 'new':
        return `${baseClasses} bg-[hsl(var(--status-new))] text-white`;
      case 'in_review':
        return `${baseClasses} bg-[hsl(var(--status-in-review))] text-[hsl(var(--status-in-review))]`;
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
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Mis Solicitudes de Offboarding</h1>
              <p className="text-muted-foreground">Gestiona y monitorea tus solicitudes de offboarding</p>
            </div>
            <Link to="/offboarding/new">
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Nueva Solicitud
              </Button>
            </Link>
          </div>

          {/* Filtros y búsqueda */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar por empleado o compañía..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filtrar por estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los estados</SelectItem>
                  <SelectItem value="new">Nuevo</SelectItem>
                  <SelectItem value="in_review">En Revisión</SelectItem>
                  <SelectItem value="in_progress">En Progreso</SelectItem>
                  <SelectItem value="on_hold">En Espera</SelectItem>
                  <SelectItem value="completed">Completado</SelectItem>
                  <SelectItem value="rejected">Rechazado</SelectItem>
                  <SelectItem value="cancelled">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Estadísticas rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-[hsl(var(--status-new))]">
                {requests.filter(r => r.status === 'new').length}
              </div>
              <p className="text-sm text-muted-foreground">Nuevas</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-[hsl(var(--status-in-progress))]">
                {requests.filter(r => r.status === 'in_progress').length}
              </div>
              <p className="text-sm text-muted-foreground">En Progreso</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-[hsl(var(--status-on-hold))]">
                {requests.filter(r => r.status === 'on_hold').length}
              </div>
              <p className="text-sm text-muted-foreground">En Espera</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-[hsl(var(--status-completed))]">
                {requests.filter(r => r.status === 'completed').length}
              </div>
              <p className="text-sm text-muted-foreground">Completadas</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabla de solicitudes */}
        <Card>
          <CardHeader>
            <CardTitle>Solicitudes de Offboarding</CardTitle>
            <CardDescription>
              Lista de todas sus solicitudes de offboarding
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredRequests.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No se encontraron solicitudes</p>
                <Link to="/offboarding/new">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Crear primera solicitud
                  </Button>
                </Link>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Empleado</TableHead>
                    <TableHead>País</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Último Día</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Creado</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-mono">#{request.id}</TableCell>
                      <TableCell className="font-medium">{request.employee_full_name}</TableCell>
                      <TableCell>{countryLabels[request.country_code]}</TableCell>
                      <TableCell>{terminationTypeLabels[request.termination_type]}</TableCell>
                      <TableCell>{format(request.last_working_day, 'dd/MM/yyyy')}</TableCell>
                      <TableCell>
                        <Badge className={getStatusBadgeClassName(request.status)}>
                          {statusLabels[request.status as keyof typeof statusLabels]}
                        </Badge>
                      </TableCell>
                      <TableCell>{format(request.created_at, 'dd/MM/yyyy')}</TableCell>
                      <TableCell>
                        <Link to={`/offboarding/${request.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClientDashboard;