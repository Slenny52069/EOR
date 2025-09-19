import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CalendarIcon, User, Building, Globe, Calendar as CalendarLucide, ChevronLeft, ChevronRight, CheckCircle, ArrowLeft } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format, addDays } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { offboardingService, testSupabaseConnection } from '@/lib/supabase';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

const countries = [
  { code: 'AL', name: 'Albania', flag: '🇦🇱' },
  { code: 'DZ', name: 'Algeria', flag: '🇩🇿' },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'AT', name: 'Austria', flag: '🇦🇹' },
  { code: 'AZ', name: 'Azerbaijan', flag: '🇦🇿' },
  { code: 'BH', name: 'Bahrain', flag: '🇧🇭' },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩' },
  { code: 'BE', name: 'Belgium', flag: '🇧🇪' },
  { code: 'BO', name: 'Bolivia', flag: '🇧🇴' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷' },
  { code: 'BG', name: 'Bulgaria', flag: '🇧🇬' },
  { code: 'KH', name: 'Cambodia', flag: '🇰🇭' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'CL', name: 'Chile', flag: '🇨🇱' },
  { code: 'CN', name: 'China', flag: '🇨🇳' },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴' },
  { code: 'CR', name: 'Costa Rica', flag: '🇨🇷' },
  { code: 'HR', name: 'Croatia', flag: '🇭🇷' },
  { code: 'CZ', name: 'Czech Republic', flag: '🇨🇿' },
  { code: 'DK', name: 'Denmark', flag: '🇩🇰' },
  { code: 'DO', name: 'Dominican Republic', flag: '🇩🇴' },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬' },
  { code: 'SV', name: 'El Salvador', flag: '🇸🇻' },
  { code: 'EE', name: 'Estonia', flag: '🇪🇪' },
  { code: 'FI', name: 'Finland', flag: '🇫🇮' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'GE', name: 'Georgia', flag: '🇬🇪' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'GR', name: 'Greece', flag: '🇬🇷' },
  { code: 'GT', name: 'Guatemala', flag: '🇬🇹' },
  { code: 'HN', name: 'Honduras', flag: '🇭🇳' },
  { code: 'HK', name: 'Hong Kong', flag: '🇭🇰' },
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩' },
  { code: 'IE', name: 'Ireland', flag: '🇮🇪' },
  { code: 'IL', name: 'Israel', flag: '🇮🇱' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹' },
  { code: 'KZ', name: 'Kazakhstan', flag: '🇰🇿' },
  { code: 'XK', name: 'Kosovo', flag: '🇽🇰' },
  { code: 'LV', name: 'Latvia', flag: '🇱🇻' },
  { code: 'LT', name: 'Lithuania', flag: '🇱🇹' },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾' },
  { code: 'MT', name: 'Malta', flag: '🇲🇹' },
  { code: 'MU', name: 'Mauritius', flag: '🇲🇺' },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽' },
  { code: 'MD', name: 'Moldova', flag: '🇲🇩' },
  { code: 'MA', name: 'Morocco', flag: '🇲🇦' },
  { code: 'NA', name: 'Namibia', flag: '🇳🇦' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱' },
  { code: 'NZ', name: 'New Zealand', flag: '🇳🇿' },
  { code: 'NI', name: 'Nicaragua', flag: '🇳🇮' },
  { code: 'MK', name: 'North Macedonia', flag: '🇲🇰' },
  { code: 'OM', name: 'Oman', flag: '🇴🇲' },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰' },
  { code: 'PA', name: 'Panama', flag: '🇵🇦' },
  { code: 'PY', name: 'Paraguay', flag: '🇵🇾' },
  { code: 'PE', name: 'Peru', flag: '🇵🇪' },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭' },
  { code: 'PL', name: 'Poland', flag: '🇵🇱' },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹' },
  { code: 'PR', name: 'Puerto Rico', flag: '🇵🇷' },
  { code: 'RO', name: 'Romania', flag: '🇷🇴' },
  { code: 'RW', name: 'Rwanda', flag: '🇷🇼' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'SN', name: 'Senegal', flag: '🇸🇳' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
  { code: 'SK', name: 'Slovakia', flag: '🇸🇰' },
  { code: 'SI', name: 'Slovenia', flag: '🇸🇮' },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸' },
  { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰' },
  { code: 'SE', name: 'Sweden', flag: '🇸🇪' },
  { code: 'TZ', name: 'Tanzania', flag: '🇹🇿' },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'UY', name: 'Uruguay', flag: '🇺🇾' },
];

const terminationTypes = [
  { value: 'with_cause', label: 'Termination with Cause' },
  { value: 'without_cause', label: 'Termination without Cause' },
  { value: 'trial_end', label: 'End of Trial Period' },
];

const offboardingSchema = z.object({
  employee_full_name: z.string().min(3, 'Name must be at least 3 characters'),
  customer_company_name: z.string().min(2, 'Company name must be at least 2 characters'),
  company_email: z.string().email('Please enter a valid email address'),
  country_code: z.string().min(1, 'Must select a country'),
  termination_type: z.enum(['with_cause', 'without_cause', 'trial_end'], {
    required_error: 'Must select a termination type',
  }),
  disciplinary_process_done: z.boolean().optional(),
  last_working_day: z.date({
    required_error: 'Must select the last working day',
  }),
  notification_date: z.date({
    required_error: 'Must select the notification date',
  }),
}).superRefine((data, ctx) => {
  // Validation: if termination with cause, disciplinary process is mandatory
  if (data.termination_type === 'with_cause' && data.disciplinary_process_done === undefined) {
    ctx.addIssue({
      path: ['disciplinary_process_done'],
      code: z.ZodIssueCode.custom,
      message: 'This field is required for terminations with cause',
    });
  }

  // Validation: for CO, US, SV, and CL, minimum 15 calendar days; for all others, 30 calendar days
  const minDays = ['CO', 'US', 'SV', 'CL'].includes(data.country_code) ? 15 : 30;
  const minDate = addDays(new Date(), minDays);
  
  if (data.last_working_day < minDate) {
    ctx.addIssue({
      path: ['last_working_day'],
      code: z.ZodIssueCode.custom,
      message: `The selected date does not meet the notification period required by the country's law (${minDays} calendar days). Please choose an equal or later date. If this date is not possible, you can contact your Customer Success Manager to continue the process.`,
    });
  }

  // Validation: notification date cannot be later than last working day
  if (data.notification_date > data.last_working_day) {
    ctx.addIssue({
      path: ['notification_date'],
      code: z.ZodIssueCode.custom,
      message: 'The notification date cannot be later than the last working day.',
    });
  }
});

type OffboardingFormData = z.infer<typeof offboardingSchema>;

const OffboardingForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const totalSteps = 4;
  const stepTitles = [
    'Employee & Client Information',
    'Termination Details',
    'Notifications',
    'Review & Submit'
  ];
  
  const form = useForm<OffboardingFormData>({
    resolver: zodResolver(offboardingSchema),
    defaultValues: {
      employee_full_name: '',
      customer_company_name: '',
      company_email: '',
      country_code: '',
      termination_type: undefined,
      disciplinary_process_done: undefined,
      last_working_day: undefined,
      notification_date: undefined,
    },
  });

  const watchTerminationType = form.watch('termination_type');
  const watchCountry = form.watch('country_code');

  const handleSubmitClick = () => {
    setShowConfirmDialog(true);
  };

  const onSubmit = async (data: OffboardingFormData) => {
    setIsSubmitting(true);
    try {
      // Probar conexión con Supabase primero
      console.log('Testing Supabase connection...');
      const connectionTest = await testSupabaseConnection();
      
      if (!connectionTest.success) {
        throw new Error(`Supabase connection failed: ${connectionTest.error}`);
      }
      
      console.log('Supabase connection successful, proceeding with data submission...');
      
      // Preparar los datos para Supabase
      const offboardingData = {
        employee_full_name: data.employee_full_name,
        customer_company_name: data.customer_company_name,
        company_email: data.company_email,
        country_code: data.country_code,
        termination_type: data.termination_type,
        disciplinary_process_done: data.disciplinary_process_done,
        last_working_day: data.last_working_day.toISOString(),
        notification_date: data.notification_date.toISOString(),
      };

      console.log('Submitting data to Supabase:', offboardingData);
      
      // Enviar a Supabase
      const result = await offboardingService.createOffboardingRequest(offboardingData);
      
      console.log('Offboarding request created:', result);
      
      // Mostrar mensaje de éxito
      toast({
        title: 'Success',
        description: 'Your offboarding request has been submitted successfully!',
      });
      
      // Set submitted state
      setIsSubmitted(true);
      
    } catch (error) {
      console.error('Error submitting offboarding request:', error);
      
      // Mostrar error más específico
      let errorMessage = 'There was a problem submitting the request. Please try again.';
      
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'object' && error !== null && 'message' in error) {
        errorMessage = String(error.message);
      }
      
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getMinDate = () => {
    const minDays = ['CO', 'US', 'SV', 'CL'].includes(watchCountry) ? 15 : 30;
    return addDays(new Date(), minDays);
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const validateCurrentStep = async () => {
    let fieldsToValidate: (keyof OffboardingFormData)[] = [];
    
    switch (currentStep) {
      case 1:
        fieldsToValidate = ['employee_full_name', 'customer_company_name', 'company_email', 'country_code'];
        break;
      case 2:
        fieldsToValidate = ['termination_type', 'last_working_day'];
        if (watchTerminationType === 'with_cause') {
          fieldsToValidate.push('disciplinary_process_done');
        }
        break;
      case 3:
        fieldsToValidate = ['notification_date'];
        break;
    }
    
    const isValid = await form.trigger(fieldsToValidate);
    return isValid;
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (isValid) {
      nextStep();
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="employee_full_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Employee Full Name 🧑‍💼</FormLabel>
                  <FormControl>
                    <Input placeholder="Employee's full name" {...field} className="bg-white/10 border-white/30 text-white placeholder:text-white/50" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="customer_company_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Company Name 🏢</FormLabel>
                  <FormControl>
                    <Input placeholder="Your company name" {...field} className="bg-white/10 border-white/30 text-white placeholder:text-white/50" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="company_email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Company Email 📧</FormLabel>
                  <FormControl>
                    <Input 
                      type="email" 
                      placeholder="Process confirmations will be sent to this email" 
                      {...field} 
                      className="bg-white/10 border-white/30 text-white placeholder:text-white/50" 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="country_code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Employee's Country of Employment 🗺</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-white/10 border-white/30 text-white">
                        <SelectValue placeholder="Select country" className="text-white/50" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          {country.flag} {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="termination_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Select Termination Type 👇</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-2"
                    >
                      {terminationTypes.map((type) => (
                        <div key={type.value} className="flex items-center space-x-2">
                          <RadioGroupItem value={type.value} id={type.value} className="border-white/30 text-white" />
                          <Label htmlFor={type.value} className="text-white">{type.label}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {watchTerminationType === 'with_cause' && (
              <FormField
                control={form.control}
                name="disciplinary_process_done"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Has the employee already gone through a disciplinary process with Ontop? 👀</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={(value) => field.onChange(value === 'true')}
                        defaultValue={field.value?.toString()}
                        className="flex flex-col space-y-2"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="true" id="disciplinary-yes" className="border-white/30 text-white" />
                          <Label htmlFor="disciplinary-yes" className="text-white">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="false" id="disciplinary-no" className="border-white/30 text-white" />
                          <Label htmlFor="disciplinary-no" className="text-white">No</Label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="last_working_day"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-white">Employee's Last Working Day 🗓</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            'w-full pl-3 text-left font-normal bg-white/10 border-white/30 text-white hover:bg-white/20',
                            !field.value && 'text-white/50'
                          )}
                         >
                          {field.value instanceof Date && !isNaN(field.value.getTime()) ? format(field.value, 'PPP') : <span>Select date</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < getMinDate()}
                        initialFocus
                        className={cn("p-3 pointer-events-auto")}
                      />
                    </PopoverContent>
                  </Popover>
                  {watchCountry && (
                    <p className="text-sm text-white/70">
                      Minimum required date: {format(getMinDate(), 'PPP')} ({['CO', 'US', 'SV', 'CL'].includes(watchCountry) ? '15' : '30'} calendar days)
                    </p>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="notification_date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-white">Date when Ontop should communicate termination to employee 📢</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            'w-full pl-3 text-left font-normal bg-white/10 border-white/30 text-white hover:bg-white/20',
                            !field.value && 'text-white/50'
                          )}
                         >
                          {field.value instanceof Date && !isNaN(field.value.getTime()) ? format(field.value, 'PPP') : <span>Select date</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => {
                          const lastWorkingDay = form.getValues('last_working_day');
                          const maxDays = ['CO', 'US', 'SV', 'CL'].includes(watchCountry) ? 15 : 30;
                          const maxNotificationDate = addDays(new Date(), maxDays);
                          
                          return date < new Date() || 
                                 (lastWorkingDay && date >= lastWorkingDay) || 
                                 date > maxNotificationDate;
                        }}
                        initialFocus
                        className={cn("p-3 pointer-events-auto")}
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="p-4 bg-amber-50/10 border border-amber-200/30 rounded-lg">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-amber-400 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-amber-100 font-semibold text-sm mb-2">Important - Dismissal Protocol</h4>
                  <p className="text-amber-100/90 text-sm leading-relaxed">
                    Once client reports the dismissal, the employee care analyst starts the process by notifying the employee. 
                    All termination notifications must be communicated to the employee exclusively through our EOR operations team. 
                    <span className="font-medium"> This means the client should not directly inform the employee of the dismissal or send them any termination communications.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-4 p-4 bg-white/5 rounded-lg border border-white/20">
              <div>
                <h4 className="font-semibold text-white">Employee Information</h4>
                <p className="text-sm text-white/80">Name: {form.getValues('employee_full_name')}</p>
                <p className="text-sm text-white/80">Company: {form.getValues('customer_company_name')}</p>
                <p className="text-sm text-white/80">Email: {form.getValues('company_email')}</p>
                <p className="text-sm text-white/80">
                  Country: {countries.find(c => c.code === form.getValues('country_code'))?.name}
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-white">Termination Details</h4>
                <p className="text-sm text-white/80">
                  Type: {terminationTypes.find(t => t.value === form.getValues('termination_type'))?.label}
                </p>
                {form.getValues('termination_type') === 'with_cause' && (
                  <p className="text-sm text-white/80">
                    Disciplinary process: {form.getValues('disciplinary_process_done') ? 'Yes' : 'No'}
                  </p>
                )}
                <p className="text-sm text-white/80">
                  Last Working Day: {(() => {
                    const lastWorkingDay = form.getValues('last_working_day');
                    return lastWorkingDay instanceof Date && !isNaN(lastWorkingDay.getTime()) 
                      ? format(lastWorkingDay, 'PPP') 
                      : 'Not selected';
                  })()}
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-white">Notifications</h4>
                <p className="text-sm text-white/80">
                  Notification Date: {(() => {
                    const notificationDate = form.getValues('notification_date');
                    return notificationDate instanceof Date && !isNaN(notificationDate.getTime()) 
                      ? format(notificationDate, 'PPP') 
                      : 'Not selected';
                  })()}
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Success screen
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-hero py-8">
        <div className="container mx-auto max-w-2xl px-4">
          <div className="mb-8 text-center">
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-white hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
              <div className="flex-1" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Request Submitted</h1>
            <p className="text-white/80">Your offboarding request has been successfully processed</p>
          </div>

          {/* Progress Bar at 100% */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-white/80">
                Completed
              </span>
              <span className="text-sm font-medium text-white/80">
                100%
              </span>
            </div>
            <Progress value={100} className="h-2 bg-white/20 [&>div]:bg-teal-400" />
            <p className="text-sm text-white/70 mt-2 text-center">
              Request Successfully Submitted
            </p>
          </div>

          {/* Success Card */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <CheckCircle className="h-16 w-16 text-teal-400 mx-auto mb-4" />
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-4">Thanks for your time!</h2>
              <p className="text-lg text-white/90 mb-6">
                We have received your Termination of Employment Request and will contact you with the following steps 🚀
              </p>
              
              <div className="p-4 bg-teal-400/10 border border-teal-400/30 rounded-lg mb-6">
                <p className="text-teal-100 font-medium">
                  ✅ Confirmation of submission sent
                </p>
              </div>

              <Button
                onClick={() => navigate('/')}
                className="bg-gradient-button text-white border-0 hover:opacity-90"
              >
                Return EOR Hub
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero py-8">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            <div className="flex-1" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">New Offboarding</h1>
          <p className="text-white/80">Complete the form to initiate the offboarding process</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-white/80">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-white/80">
              {Math.round((currentStep / totalSteps) * 100)}%
            </span>
          </div>
          <Progress value={(currentStep / totalSteps) * 100} className="h-2 bg-white/20 [&>div]:bg-teal-400" />
          <p className="text-sm text-white/70 mt-2 text-center">
            {stepTitles[currentStep - 1]}
          </p>
        </div>

        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white text-lg">
              <User className="h-5 w-5" />
              Offboarding Information
            </CardTitle>
            <CardDescription className="text-white/80">
              Provide the necessary information to process employee termination
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {renderStep()}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className="flex items-center gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>

                  {currentStep < totalSteps ? (
                    <Button
                      type="button"
                      onClick={handleNext}
                      className="flex items-center gap-2 bg-gradient-button text-white border-0 hover:opacity-90"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
                      <AlertDialogTrigger asChild>
                        <Button
                          type="button"
                          disabled={isSubmitting}
                          onClick={handleSubmitClick}
                          className="flex items-center gap-2 bg-gradient-button text-white border-0 hover:opacity-90"
                        >
                          {isSubmitting ? 'Submitting...' : 'Submit Request'}
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="bg-white/10 backdrop-blur-sm border-white/20">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-white text-xl">Confirm Submission</AlertDialogTitle>
                          <AlertDialogDescription className="text-white/80">
                            Are you sure you want to submit this offboarding request? This action will notify the EOR operations team and cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <div className="my-4 p-4 bg-white/5 rounded-lg border border-white/20">
                          <h4 className="font-semibold text-white mb-2">Request Summary:</h4>
                          <div className="space-y-1 text-sm text-white/80">
                            <p><strong>Employee:</strong> {form.getValues('employee_full_name')}</p>
                            <p><strong>Company:</strong> {form.getValues('customer_company_name')}</p>
                            <p><strong>Email:</strong> {form.getValues('company_email')}</p>
                            <p><strong>Country:</strong> {countries.find(c => c.code === form.getValues('country_code'))?.name}</p>
                            <p><strong>Termination Type:</strong> {terminationTypes.find(t => t.value === form.getValues('termination_type'))?.label}</p>
                          </div>
                        </div>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => {
                              setShowConfirmDialog(false);
                              form.handleSubmit(onSubmit)();
                            }}
                            className="bg-gradient-button text-white border-0 hover:opacity-90"
                          >
                            Confirm & Submit
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OffboardingForm;