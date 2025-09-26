'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Chrome as Home, ChartBar as BarChart3, ArrowLeft, Users } from 'lucide-react';

interface NavigationProps {
  currentView: 'home' | 'informes' | 'clientes';
  onViewChange: (view: 'home' | 'informes' | 'clientes') => void;
  showBack?: boolean;
  onBack?: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ 
  currentView, 
  onViewChange, 
  showBack, 
  onBack 
}) => {
  return (
    <nav className="bg-white shadow-sm border-b p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showBack && onBack && (
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
          )}
          <h1 className="text-2xl font-bold text-gray-800">
            Gestión Cantina
          </h1>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={currentView === 'home' ? 'default' : 'outline'}
            onClick={() => onViewChange('home')}
            className="flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            Inicio
          </Button>
          <Button
            variant={currentView === 'informes' ? 'default' : 'outline'}
            onClick={() => onViewChange('informes')}
            className="flex items-center gap-2"
          >
            <BarChart3 className="w-4 h-4" />
            Informes
          </Button>
          <Button
            variant={currentView === 'clientes' ? 'default' : 'outline'}
            onClick={() => onViewChange('clientes')}
            className="flex items-center gap-2"
          >
            <Users className="w-4 h-4" />
            Clientes
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;