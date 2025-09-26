'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Clock, User, Trash2 } from 'lucide-react';
import { useCantinaContext } from '@/context/CantinaContext';

const ConsumosPendientes = () => {
  const { consumosPendientes, seleccionarCliente, eliminarConsumo } = useCantinaContext();

  const handleEliminarConsumo = (consumoId: string) => {
    eliminarConsumo(consumoId);
  };

  if (consumosPendientes.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Consumos Pendientes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-4">No hay consumos pendientes</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Consumos Pendientes ({consumosPendientes.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {consumosPendientes.map(consumo => (
            <div
              key={consumo.id}
              className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="font-medium">
                    {consumo.cliente.nombre} {consumo.cliente.apellido}
                  </div>
                  <div className="text-sm text-gray-500">
                    {consumo.items.length} producto{consumo.items.length !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-green-600">
                  {consumo.total.toFixed(2)}€
                </span>
                <Button
                  size="sm"
                  onClick={() => seleccionarCliente(consumo.cliente)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Abrir
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      size="sm"
                      variant="destructive"
                      className="p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>¿Eliminar consumo pendiente?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Esta acción eliminará permanentemente el consumo de{' '}
                        <strong>{consumo.cliente.nombre} {consumo.cliente.apellido}</strong>{' '}
                        por un total de <strong>{consumo.total.toFixed(2)}€</strong>.
                        Esta acción no se puede deshacer.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleEliminarConsumo(consumo.id)}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        Eliminar
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ConsumosPendientes;