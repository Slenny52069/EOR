import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { testSupabaseConnection, testBasicSupabaseConnection } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';

const TestSupabase = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);
  const { toast } = useToast();

  const handleTest = async () => {
    setIsTesting(true);
    setTestResult(null);
    
    try {
      // Primero probar conexión básica
      console.log('Testing basic connection...');
      const basicResult = await testBasicSupabaseConnection();
      console.log('Basic test result:', basicResult);
      
      // Luego probar conexión con tabla
      console.log('Testing table connection...');
      const tableResult = await testSupabaseConnection();
      console.log('Table test result:', tableResult);
      
      const combinedResult = {
        basic: basicResult,
        table: tableResult,
        overall: basicResult.success && tableResult.success
      };
      
      setTestResult(combinedResult);
      
      if (combinedResult.overall) {
        toast({
          title: 'Success',
          description: 'Supabase connection successful!',
        });
      } else {
        toast({
          title: 'Error',
          description: `Connection failed. Check console for details.`,
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Test error:', error);
      toast({
        title: 'Error',
        description: 'Test failed with unknown error',
        variant: 'destructive',
      });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero py-8">
      <div className="container mx-auto max-w-2xl px-4">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Supabase Connection Test</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={handleTest} 
              disabled={isTesting}
              className="w-full bg-gradient-button text-white border-0 hover:opacity-90"
            >
              {isTesting ? 'Testing...' : 'Test Supabase Connection'}
            </Button>
            
            {testResult && (
              <div className="mt-4 p-4 bg-white/5 rounded-lg">
                <h3 className="text-white font-semibold mb-2">Test Result:</h3>
                <pre className="text-white/80 text-sm overflow-auto">
                  {JSON.stringify(testResult, null, 2)}
                </pre>
              </div>
            )}
            
            <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <h4 className="text-blue-100 font-semibold mb-2">Environment Variables:</h4>
              <p className="text-blue-100/90 text-sm">
                VITE_SUPABASE_URL: {import.meta.env.VITE_SUPABASE_URL ? 'Present' : 'Missing'}
              </p>
              <p className="text-blue-100/90 text-sm">
                VITE_SUPABASE_ANON_KEY: {import.meta.env.VITE_SUPABASE_ANON_KEY ? 'Present' : 'Missing'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TestSupabase;
