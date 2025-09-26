'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Search } from 'lucide-react';
import { useCantinaContext } from '@/context/CantinaContext';
import { getClientes } from '@/lib/localStorage';
import { Cliente } from '@/types';

const ClienteForm = () => {
  const [busqueda, setBusqueda] = useState('');
  const [clientesFiltrados, setClientesFiltrados] = useState<Cliente[]>([]);
  const [todosLosClientes, setTodosLosClientes] = useState<Cliente[]>([]);
  const { seleccionarCliente } = useCantinaContext();

  useEffect(() => {
    const clientes = getClientes();
    setTodosLosClientes(clientes);
    setClientesFiltrados(clientes);
  }, []);

  useEffect(() => {
    if (busqueda.trim() === '') {
      setClientesFiltrados(todosLosClientes);
    } else {
      const filtrados = todosLosClientes.filter(cliente =>
        `${cliente.nombre} ${cliente.apellido}`.toLowerCase().includes(busqueda.toLowerCase()) ||
        cliente.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        cliente.apellido.toLowerCase().includes(busqueda.toLowerCase())
      );
      setClientesFiltrados(filtrados);
    }
  }, [busqueda, todosLosClientes]);

  const handleSeleccionarCliente = (cliente: Cliente) => {
    seleccionarCliente(cliente);
    setBusqueda('');
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <User className="w-8 h-8 text-blue-600" />
          Seleccionar Cliente del Torneo
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Buscar cliente por nombre o apellido..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="pl-12 text-lg p-3 h-12"
          />
        </div>

        <div className="max-h-96 overflow-y-auto space-y-2">
          {clientesFiltrados.length > 0 ? (
            clientesFiltrados.map(cliente => (
              <Button
                key={cliente.id}
                onClick={() => handleSeleccionarCliente(cliente)}
                variant="outline"
                className="w-full justify-start text-left h-14 text-lg hover:bg-blue-50 hover:border-blue-300"
              >
                <User className="w-5 h-5 mr-3 text-blue-600" />
                <div>
                  <div className="font-semibold">
                    {cliente.nombre} {cliente.apellido}
                  </div>
                </div>
              </Button>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <User className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No se encontraron clientes</p>
              <p className="text-sm">Intenta con otro término de búsqueda</p>
            </div>
          )}
        </div>

        {busqueda && (
          <div className="text-sm text-gray-500 text-center">
            Mostrando {clientesFiltrados.length} de {todosLosClientes.length} clientes
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ClienteForm;