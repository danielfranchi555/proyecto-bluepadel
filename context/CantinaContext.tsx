'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Cliente, Consumo, Producto, ItemConsumo } from '@/types';
import { 
  initializeLocalStorage, 
  getProductos, 
  getConsumosPendientes,
  saveCliente,
  saveConsumo,
  findClienteByName,
  generateId,
  formatDate,
  formatDateTime,
  getConsumosByCliente,
  deleteConsumo,
  deleteCliente,
  getClientes
} from '@/lib/localStorage';

interface CantinaContextType {
  // Estado
  clienteActual: Cliente | null;
  consumoActual: Consumo | null;
  productos: Producto[];
  consumosPendientes: Consumo[];
  todosLosClientes: Cliente[];
  
  // Acciones
  buscarOCrearCliente: (nombre: string, apellido: string) => Cliente;
  seleccionarCliente: (cliente: Cliente) => void;
  agregarProducto: (producto: Producto, cantidad?: number) => void;
  actualizarCantidad: (productoId: string, cantidad: number) => void;
  eliminarItem: (productoId: string) => void;
  procesarPago: (metodoPago: 'tanti' | 'posnet', montoEntregado?: number) => void;
  cargarConsumos: () => void;
  limpiarClienteActual: () => void;
  eliminarConsumo: (consumoId: string) => void;
  eliminarCliente: (clienteId: string) => void;
  actualizarCliente: (cliente: Cliente) => void;
  cargarClientes: () => void;
}

const CantinaContext = createContext<CantinaContextType | undefined>(undefined);

export const useCantinaContext = () => {
  const context = useContext(CantinaContext);
  if (!context) {
    throw new Error('useCantinaContext debe usarse dentro de CantinaProvider');
  }
  return context;
};

interface CantinaProviderProps {
  children: ReactNode;
}

export const CantinaProvider: React.FC<CantinaProviderProps> = ({ children }) => {
  const [clienteActual, setClienteActual] = useState<Cliente | null>(null);
  const [consumoActual, setConsumoActual] = useState<Consumo | null>(null);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [consumosPendientes, setConsumosPendientes] = useState<Consumo[]>([]);
  const [todosLosClientes, setTodosLosClientes] = useState<Cliente[]>([]);

  useEffect(() => {
    initializeLocalStorage();
    setProductos(getProductos());
    cargarConsumos();
    cargarClientes();
  }, []);

  const cargarConsumos = () => {
    setConsumosPendientes(getConsumosPendientes());
  };

  const cargarClientes = () => {
    setTodosLosClientes(getClientes());
  };

  const buscarOCrearCliente = (nombre: string, apellido: string): Cliente => {
    let cliente = findClienteByName(nombre, apellido);
    
    if (!cliente) {
      cliente = {
        id: generateId(),
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        fechaCreacion: formatDateTime()
      };
      saveCliente(cliente);
      cargarClientes();
    }
    
    return cliente;
  };

  const seleccionarCliente = (cliente: Cliente) => {
    setClienteActual(cliente);
    
    // Buscar consumo pendiente existente
    const consumosCliente = getConsumosByCliente(cliente.id);
    if (consumosCliente.length > 0) {
      setConsumoActual(consumosCliente[0]);
    } else {
      // Crear nuevo consumo
      const nuevoConsumo: Consumo = {
        id: generateId(),
        clienteId: cliente.id,
        cliente,
        items: [],
        total: 0,
        fecha: formatDateTime(),
        estado: 'pendiente'
      };
      setConsumoActual(nuevoConsumo);
    }
  };

  const agregarProducto = (producto: Producto, cantidad: number = 1) => {
    if (!consumoActual) return;

    const itemsActualizados = [...consumoActual.items];
    const existingItemIndex = itemsActualizados.findIndex(item => item.producto.id === producto.id);

    if (existingItemIndex >= 0) {
      itemsActualizados[existingItemIndex].cantidad += cantidad;
      itemsActualizados[existingItemIndex].subtotal = 
        itemsActualizados[existingItemIndex].cantidad * producto.precio;
    } else {
      itemsActualizados.push({
        producto,
        cantidad,
        subtotal: cantidad * producto.precio
      });
    }

    const total = itemsActualizados.reduce((sum, item) => sum + item.subtotal, 0);
    
    const consumoActualizado = {
      ...consumoActual,
      items: itemsActualizados,
      total
    };

    setConsumoActual(consumoActualizado);
    saveConsumo(consumoActualizado);
    cargarConsumos();
  };

  const actualizarCantidad = (productoId: string, cantidad: number) => {
    if (!consumoActual) return;

    const itemsActualizados = consumoActual.items.map(item => {
      if (item.producto.id === productoId) {
        return {
          ...item,
          cantidad,
          subtotal: cantidad * item.producto.precio
        };
      }
      return item;
    }).filter(item => item.cantidad > 0);

    const total = itemsActualizados.reduce((sum, item) => sum + item.subtotal, 0);
    
    const consumoActualizado = {
      ...consumoActual,
      items: itemsActualizados,
      total
    };

    setConsumoActual(consumoActualizado);
    saveConsumo(consumoActualizado);
    cargarConsumos();
  };

  const eliminarItem = (productoId: string) => {
    if (!consumoActual) return;

    const itemsActualizados = consumoActual.items.filter(item => item.producto.id !== productoId);
    const total = itemsActualizados.reduce((sum, item) => sum + item.subtotal, 0);
    
    const consumoActualizado = {
      ...consumoActual,
      items: itemsActualizados,
      total
    };

    setConsumoActual(consumoActualizado);
    saveConsumo(consumoActualizado);
    cargarConsumos();
  };

  const procesarPago = (metodoPago: 'tanti' | 'posnet', montoEntregado?: number) => {
    if (!consumoActual) return;

    const vuelto = metodoPago === 'tanti' && montoEntregado ? montoEntregado - consumoActual.total : 0;
    
    const consumoPagado = {
      ...consumoActual,
      estado: 'pagado' as const,
      metodoPago,
      montoEntregado: montoEntregado || consumoActual.total,
      vuelto,
      fechaPago: formatDateTime()
    };

    saveConsumo(consumoPagado);
    cargarConsumos();
    
    // Limpiar estado actual
    setClienteActual(null);
    setConsumoActual(null);
  };

  const limpiarClienteActual = () => {
    setClienteActual(null);
    setConsumoActual(null);
  };

  const eliminarConsumo = (consumoId: string) => {
    deleteConsumo(consumoId);
    cargarConsumos();
  };

  const eliminarCliente = (clienteId: string) => {
    deleteCliente(clienteId);
    cargarClientes();
    cargarConsumos();
  };

  const actualizarCliente = (cliente: Cliente) => {
    saveCliente(cliente);
    cargarClientes();
  };

  const value: CantinaContextType = {
    clienteActual,
    consumoActual,
    productos,
    consumosPendientes,
    todosLosClientes,
    buscarOCrearCliente,
    seleccionarCliente,
    agregarProducto,
    actualizarCantidad,
    eliminarItem,
    procesarPago,
    cargarConsumos,
    limpiarClienteActual,
    eliminarConsumo,
    eliminarCliente,
    actualizarCliente,
    cargarClientes
  };

  return (
    <CantinaContext.Provider value={value}>
      {children}
    </CantinaContext.Provider>
  );
};