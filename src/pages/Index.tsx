import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Settings, Plus, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ontopLogo from '@/assets/ontop-logo.png';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-eor-black to-eor-dark">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src={ontopLogo} 
                alt="Ontop Logo" 
                className="h-10 w-auto"
              />
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold text-white">Ontop EOR Hub</h1>
                <p className="text-sm text-white/70">Initial module: Automated Offboarding</p>
              </div>
            </div>
            <nav className="flex items-center space-x-6">
              <a href="mailto:larenas@getontop.com" className="text-white/80 hover:text-white transition-colors">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-white mb-8">
            Automate and simplify the offboarding process
          </h2>
          <div className="flex justify-center">
            <Link to="/offboarding/new">
              <Button 
                size="lg" 
                className="flex items-center gap-2 bg-gradient-to-r from-eor-dark to-eor-accent text-white border-0 hover:opacity-90 transition-opacity px-8 py-4 text-lg"
              >
                <Plus className="h-5 w-5" />
                New Request
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Main Features
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Users className="h-6 w-6 text-secondary" />
                  Client Module
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/80">
                  With our intuitive form, you can start management quickly and, 
                  thanks to real-time tracking, you'll always be aware of the process.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <BarChart3 className="h-6 w-6 text-warning" />
                  Upcoming Releases
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/80">
                  Soon you'll be able to count on new modules to handle Hiring 
                  and News processes, all on the same platform.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Articles of Interest */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-8">
              Articles of Interest
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-all">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-white mb-3">
                  EOR US Offboarding
                </h4>
                <a 
                  href="https://getontop.zendesk.com/hc/es-419/articles/37536590405268-Proceso-de-Onboarding" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-eor-accent hover:text-eor-accent/80 transition-colors text-sm"
                >
                  Onboarding Process →
                </a>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-all">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-white mb-3">
                  EOR Other Regions Offboarding
                </h4>
                <a 
                  href="https://getontop.zendesk.com/hc/es-419/articles/37251821801748-Proceso-de-Offboarding" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-eor-accent hover:text-eor-accent/80 transition-colors text-sm"
                >
                  Offboarding Process →
                </a>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-all">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-white mb-3">
                  EOR Colombia Offboarding
                </h4>
                <a 
                  href="https://getontop.zendesk.com/hc/es-419/articles/37248464768660-Proceso-de-Salida-de-Empleados" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-eor-accent hover:text-eor-accent/80 transition-colors text-sm"
                >
                  Employee Exit Process →
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/60">
            © 2025 Ontop EOR Hub. Built with React, Tailwind CSS and Supabase.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
