import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter, 
  Eye, 
  Bell, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  XCircle,
  Users,
  Building,
  Globe
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

// Mock data expandido para admin
const mockRequests = [
  {
    id: '1',
    employee_full_name: 'Juan Pérez',
    customer_company_name: 'TechCorp',
    customer_id: 'cust-1',
    country_code: 'CO',
    termination_type: 'without_cause',
    last_working_day: new Date('2025-10-15'),
    status: 'new',
    priority: 'high',
    created_at: new Date('2025-09-12'),
    updated_at: new Date('2025-09-12'),
    created_by_user: 'hr.manager@techcorp.com',
  },
  {
    id: '2',
    employee_full_name: 'María González',
    customer_company_name: 'InnovateAR',
    customer_id: 'cust-2',
    country_code: 'AR',
    termination_type: 'with_cause',
    last_working_day: new Date('2025-10-20'),
    status: 'in_progress',
    priority: 'medium',
    created_at: new Date('2025-09-10'),
    updated_at: new Date('2025-09-11'),
    created_by_user: 'hr@innovatear.com',
  },
  {
    id: '3',
    employee_full_name: 'Carlos Rodríguez',
    customer_company_name: 'StartupMX',
    customer_id: 'cust-3',
    country_code: 'MX',
    termination_type: 'trial_end',
    last_working_day: new Date('2025-09-30'),
    status: 'completed',
    priority: 'low',
    created_at: new Date('2025-09-01'),
    updated_at: new Date('2025-09-05'),
    created_by_user: 'people@startupmx.com',
  },
  {
    id: '4',
    employee_full_name: 'Ana Silva',
    customer_company_name: 'EmpresaPE',
    customer_id: 'cust-4',
    country_code: 'PE',
    termination_type: 'without_cause',
    last_working_day: new Date('2025-11-01'),
    status: 'in_review',
    priority: 'high',
    created_at: new Date('2025-09-11'),
    updated_at: new Date('2025-09-12'),
    created_by_user: 'rrhh@empresape.com',
  },
  {
    id: '5',
    employee_full_name: 'Roberto Fernández',
    customer_company_name: 'CompanyCL',
    customer_id: 'cust-5',
    country_code: 'CL',
    termination_type: 'with_cause',
    last_working_day: new Date('2025-10-25'),
    status: 'on_hold',
    priority: 'high',
    created_at: new Date('2025-09-08'),
    updated_at: new Date('2025-09-10'),
    created_by_user: 'hr@companycl.com',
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

const priorityLabels = {
  low: 'Baja',
  medium: 'Media',
  high: 'Alta',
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

const AdminDashboard = () => {
  const [requests, setRequests] = useState(mockRequests);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredRequests = requests.filter((request) => {
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    const matchesCountry = countryFilter === 'all' || request.country_code === countryFilter;
    const matchesSearch = 
      request.employee_full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.customer_company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.created_by_user.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Tab filtering
    let matchesTab = true;
    if (activeTab === 'urgent') {
      matchesTab = request.priority === 'high' && ['new', 'in_review'].includes(request.status);
    } else if (activeTab === 'active') {
      matchesTab = ['in_progress', 'in_review'].includes(request.status);
    } else if (activeTab === 'completed') {
      matchesTab = request.status === 'completed';
    }
    
    return matchesStatus && matchesPriority && matchesCountry && matchesSearch && matchesTab;
  });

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

  const getPriorityBadgeClassName = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-[hsl(var(--status-on-hold))] text-white';
      case 'medium':
        return 'bg-[hsl(var(--status-in-review))] text-white';
      case 'low':
        return 'bg-[hsl(var(--status-in-progress))] text-white';
      default:
        return '';
    }
  };

  const stats = {
    total: requests.length,
    new: requests.filter(r => r.status === 'new').length,
    inProgress: requests.filter(r => ['in_progress', 'in_review'].includes(r.status)).length,
    urgent: requests.filter(r => r.priority === 'high' && ['new', 'in_review'].includes(r.status)).length,
    completed: requests.filter(r => r.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Panel de Administración</h1>
              <p className="text-muted-foreground">Gestiona todas las solicitudes de offboarding</p>
            </div>
            <Button className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notificaciones ({stats.urgent})
            </Button>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-muted-foreground" />
                <div className="ml-4">
                  <div className="text-2xl font-bold">{stats.total}</div>
                  <p className="text-sm text-muted-foreground">Total</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center">
                <AlertCircle className="h-8 w-8 text-[hsl(var(--status-new))]" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-[hsl(var(--status-new))]">{stats.new}</div>
                  <p className="text-sm text-muted-foreground">Nuevas</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-[hsl(var(--status-in-progress))]" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-[hsl(var(--status-in-progress))]">{stats.inProgress}</div>
                  <p className="text-sm text-muted-foreground">Activas</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center">
                <XCircle className="h-8 w-8 text-[hsl(var(--status-on-hold))]" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-[hsl(var(--status-on-hold))]">{stats.urgent}</div>
                  <p className="text-sm text-muted-foreground">Urgentes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-[hsl(var(--status-completed))]" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-[hsl(var(--status-completed))]">{stats.completed}</div>
                  <p className="text-sm text-muted-foreground">Completadas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtros */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Buscar por empleado, compañía o usuario..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="new">Nuevo</SelectItem>
                    <SelectItem value="in_review">En Revisión</SelectItem>
                    <SelectItem value="in_progress">En Progreso</SelectItem>
                    <SelectItem value="on_hold">En Espera</SelectItem>
                    <SelectItem value="completed">Completado</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Prioridad" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="high">Alta</SelectItem>
                    <SelectItem value="medium">Media</SelectItem>
                    <SelectItem value="low">Baja</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={countryFilter} onValueChange={setCountryFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="País" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="CO">🇨🇴 Colombia</SelectItem>
                    <SelectItem value="AR">🇦🇷 Argentina</SelectItem>
                    <SelectItem value="MX">🇲🇽 México</SelectItem>
                    <SelectItem value="PE">🇵🇪 Perú</SelectItem>
                    <SelectItem value="CL">🇨🇱 Chile</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs y tabla */}
        <Card>
          <CardHeader>
            <CardTitle>Solicitudes de Offboarding</CardTitle>
            <CardDescription>
              Gestiona y procesa todas las solicitudes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">Todas ({requests.length})</TabsTrigger>
                <TabsTrigger value="urgent">Urgentes ({stats.urgent})</TabsTrigger>
                <TabsTrigger value="active">Activas ({stats.inProgress})</TabsTrigger>
                <TabsTrigger value="completed">Completadas ({stats.completed})</TabsTrigger>
              </TabsList>
              
              <TabsContent value={activeTab} className="mt-6">
                {filteredRequests.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No se encontraron solicitudes</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Empleado</TableHead>
                        <TableHead>Compañía</TableHead>
                        <TableHead>País</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Último Día</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Prioridad</TableHead>
                        <TableHead>Creado</TableHead>
                        <TableHead>Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRequests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell className="font-mono">#{request.id}</TableCell>
                          <TableCell className="font-medium">{request.employee_full_name}</TableCell>
                          <TableCell>{request.customer_company_name}</TableCell>
                          <TableCell>{countryLabels[request.country_code]}</TableCell>
                          <TableCell>{terminationTypeLabels[request.termination_type]}</TableCell>
                          <TableCell>{format(request.last_working_day, 'dd/MM/yyyy')}</TableCell>
                          <TableCell>
                            <Badge className={getStatusBadgeClassName(request.status)}>
                              {statusLabels[request.status as keyof typeof statusLabels]}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getPriorityBadgeClassName(request.priority)}>
                              {priorityLabels[request.priority as keyof typeof priorityLabels]}
                            </Badge>
                          </TableCell>
                          <TableCell>{format(request.created_at, 'dd/MM/yyyy')}</TableCell>
                          <TableCell>
                            <Link to={`/admin/offboarding/${request.id}`}>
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
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;