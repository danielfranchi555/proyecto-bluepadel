'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import ClienteForm from '@/components/ClienteForm';
import ProductosList from '@/components/ProductosList';
import ConsumoActual from '@/components/ConsumoActual';
import PagoForm from '@/components/PagoForm';
import ConsumosPendientes from '@/components/ConsumosPendientes';
import InformeDiario from '@/components/InformeDiario';
import GestionClientes from '@/components/GestionClientes';
import { useCantinaContext } from '@/context/CantinaContext';

export default function Home() {
  const [currentView, setCurrentView] = useState<'home' | 'informes' | 'clientes'>('home');
  const { clienteActual, limpiarClienteActual } = useCantinaContext();

  if (currentView === 'informes') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation 
          currentView={currentView} 
          onViewChange={setCurrentView}
        />
        <main className="max-w-7xl mx-auto p-4">
          <InformeDiario />
        </main>
      </div>
    );
  }

  if (currentView === 'clientes') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation 
          currentView={currentView} 
          onViewChange={setCurrentView}
        />
        <main className="max-w-7xl mx-auto p-4">
          <GestionClientes />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        currentView={currentView} 
        onViewChange={setCurrentView}
        showBack={!!clienteActual}
        onBack={limpiarClienteActual}
      />
      
      <main className="max-w-7xl mx-auto p-4">
        {!clienteActual ? (
          // Vista de selección de cliente y consumos pendientes
          <div className="space-y-6">
            <div className="flex justify-center">
              <ClienteForm />
            </div>
            <ConsumosPendientes />
          </div>
        ) : (
          // Vista de productos y consumo actual
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="space-y-6">
              <ProductosList />
            </div>
            <div className="space-y-6">
              <ConsumoActual />
              <PagoForm />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}