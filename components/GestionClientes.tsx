'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Users, Plus, CreditCard as Edit, Trash2, Search } from 'lucide-react';
import { useCantinaContext } from '@/context/CantinaContext';
import { Cliente } from '@/types';
import { generateId, formatDateTime } from '@/lib/localStorage';

const GestionClientes = () => {
  const { todosLosClientes, actualizarCliente, eliminarCliente } = useCantinaContext();
  const [busqueda, setBusqueda] = useState('');
  const [clienteEditando, setClienteEditando] = useState<Cliente | null>(null);
  const [nuevoCliente, setNuevoCliente] = useState({ nombre: '', apellido: '' });
  const [dialogAbierto, setDialogAbierto] = useState(false);

  const clientesFiltrados = todosLosClientes.filter(cliente =>
    `${cliente.nombre} ${cliente.apellido}`.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleCrearCliente = () => {
    if (!nuevoCliente.nombre.trim() || !nuevoCliente.apellido.trim()) {
      alert('Por favor, completa todos los campos');
      return;
    }

    const cliente: Cliente = {
      id: generateId(),
      nombre: nuevoCliente.nombre.trim(),
      apellido: nuevoCliente.apellido.trim(),
      fechaCreacion: formatDateTime()
    };

    actualizarCliente(cliente);
    setNuevoCliente({ nombre: '', apellido: '' });
    setDialogAbierto(false);
  };

  const handleEditarCliente = () => {
    if (!clienteEditando || !clienteEditando.nombre.trim() || !clienteEditando.apellido.trim()) {
      alert('Por favor, completa todos los campos');
      return;
    }

    actualizarCliente(clienteEditando);
    setClienteEditando(null);
  };

  const handleEliminarCliente = (clienteId: string) => {
    eliminarCliente(clienteId);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Gestión de Clientes ({todosLosClientes.length})
            </CardTitle>
            <Dialog open={dialogAbierto} onOpenChange={setDialogAbierto}>
              <DialogTrigger asChild>
                <Button className="bg-green-600 hover:bg-green-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Nuevo Cliente
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Crear Nuevo Cliente</DialogTitle>
                  <DialogDescription>
                    Ingresa los datos del nuevo cliente para el torneo.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Nombre</label>
                    <Input
                      value={nuevoCliente.nombre}
                      onChange={(e) => setNuevoCliente({ ...nuevoCliente, nombre: e.target.value })}
                      placeholder="Nombre del cliente"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Apellido</label>
                    <Input
                      value={nuevoCliente.apellido}
                      onChange={(e) => setNuevoCliente({ ...nuevoCliente, apellido: e.target.value })}
                      placeholder="Apellido del cliente"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogAbierto(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleCrearCliente} className="bg-green-600 hover:bg-green-700">
                    Crear Cliente
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Buscar cliente..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Apellido</TableHead>
                <TableHead>Fecha Creación</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clientesFiltrados.map(cliente => (
                <TableRow key={cliente.id}>
                  <TableCell className="font-medium">{cliente.nombre}</TableCell>
                  <TableCell>{cliente.apellido}</TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {new Date(cliente.fechaCreacion).toLocaleDateString('es-ES')}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setClienteEditando({ ...cliente })}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Editar Cliente</DialogTitle>
                            <DialogDescription>
                              Modifica los datos del cliente.
                            </DialogDescription>
                          </DialogHeader>
                          {clienteEditando && (
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium mb-1">Nombre</label>
                                <Input
                                  value={clienteEditando.nombre}
                                  onChange={(e) => setClienteEditando({ 
                                    ...clienteEditando, 
                                    nombre: e.target.value 
                                  })}
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium mb-1">Apellido</label>
                                <Input
                                  value={clienteEditando.apellido}
                                  onChange={(e) => setClienteEditando({ 
                                    ...clienteEditando, 
                                    apellido: e.target.value 
                                  })}
                                />
                              </div>
                            </div>
                          )}
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setClienteEditando(null)}>
                              Cancelar
                            </Button>
                            <Button onClick={handleEditarCliente} className="bg-blue-600 hover:bg-blue-700">
                              Guardar Cambios
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>¿Eliminar cliente?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Esta acción eliminará permanentemente a{' '}
                              <strong>{cliente.nombre} {cliente.apellido}</strong>{' '}
                              y todos sus consumos asociados. Esta acción no se puede deshacer.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleEliminarCliente(cliente.id)}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              Eliminar
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {clientesFiltrados.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No se encontraron clientes</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default GestionClientes;