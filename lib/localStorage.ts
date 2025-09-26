import { Cliente, Consumo, Producto, InformeDiario } from '@/types';

const STORAGE_KEYS = {
  CLIENTES: 'cantina_clientes',
  CONSUMOS: 'cantina_consumos',
  PRODUCTOS: 'cantina_productos',
  INFORMES: 'cantina_informes'
};

export const PRODUCTOS_PREDEFINIDOS: Producto[] = [
  { id: '1', nombre: 'Powerade', precio: 2 },
  { id: '2', nombre: 'Aqua', precio: 1 },
  { id: '3', nombre: 'Birra', precio: 2.5 },
  { id: '4', nombre: 'Patatine', precio: 1.5 },
  { id: '5', nombre: 'Barreta cereali', precio: 1.5 },
  { id: '6', nombre: 'Redbull', precio: 2.5 },
  { id: '7', nombre: 'Monster', precio: 3 },
  { id: '8', nombre: 'Magnesio', precio: 2.5 },
  { id: '9', nombre: 'Coca Cola', precio: 2 },
  { id: '10', nombre: 'Pepsi', precio: 2 },
  { id: '11', nombre: 'Té', precio: 2 },
];

export const CLIENTES_TORNEO: Cliente[] = [
  { id: 'c1', nombre: 'Marco', apellido: 'Rossi', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c2', nombre: 'Luca', apellido: 'Bianchi', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c3', nombre: 'Andrea', apellido: 'Verdi', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c4', nombre: 'Francesco', apellido: 'Neri', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c5', nombre: 'Alessandro', apellido: 'Ferrari', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c6', nombre: 'Matteo', apellido: 'Romano', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c7', nombre: 'Lorenzo', apellido: 'Ricci', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c8', nombre: 'Davide', apellido: 'Marino', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c9', nombre: 'Simone', apellido: 'Greco', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c10', nombre: 'Federico', apellido: 'Bruno', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c11', nombre: 'Riccardo', apellido: 'Gallo', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c12', nombre: 'Gabriele', apellido: 'Conti', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c13', nombre: 'Tommaso', apellido: 'De Luca', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c14', nombre: 'Nicola', apellido: 'Mancini', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c15', nombre: 'Antonio', apellido: 'Costa', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c16', nombre: 'Michele', apellido: 'Giordano', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c17', nombre: 'Stefano', apellido: 'Lombardi', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c18', nombre: 'Daniele', apellido: 'Moretti', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c19', nombre: 'Giuseppe', apellido: 'Barbieri', fechaCreacion: '2025-01-27T10:00:00.000Z' },
  { id: 'c20', nombre: 'Roberto', apellido: 'Fontana', fechaCreacion: '2025-01-27T10:00:00.000Z' },
];

// Inicializar productos en localStorage
export const initializeLocalStorage = () => {
  if (typeof window === 'undefined') return;
  
  const existingProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTOS);
  if (!existingProducts) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTOS, JSON.stringify(PRODUCTOS_PREDEFINIDOS));
  }
  
  // Inicializar clientes del torneo
  const existingClients = localStorage.getItem(STORAGE_KEYS.CLIENTES);
  if (!existingClients) {
    localStorage.setItem(STORAGE_KEYS.CLIENTES, JSON.stringify(CLIENTES_TORNEO));
  }
};

// Clientes
export const getClientes = (): Cliente[] => {
  if (typeof window === 'undefined') return [];
  const clientes = localStorage.getItem(STORAGE_KEYS.CLIENTES);
  return clientes ? JSON.parse(clientes) : [];
};

export const saveCliente = (cliente: Cliente): void => {
  const clientes = getClientes();
  const existingIndex = clientes.findIndex(c => c.id === cliente.id);
  
  if (existingIndex >= 0) {
    clientes[existingIndex] = cliente;
  } else {
    clientes.push(cliente);
  }
  
  localStorage.setItem(STORAGE_KEYS.CLIENTES, JSON.stringify(clientes));
};

export const findClienteByName = (nombre: string, apellido: string): Cliente | null => {
  const clientes = getClientes();
  return clientes.find(c => 
    c.nombre.toLowerCase() === nombre.toLowerCase() && 
    c.apellido.toLowerCase() === apellido.toLowerCase()
  ) || null;
};

// Productos
export const getProductos = (): Producto[] => {
  if (typeof window === 'undefined') return PRODUCTOS_PREDEFINIDOS;
  const productos = localStorage.getItem(STORAGE_KEYS.PRODUCTOS);
  return productos ? JSON.parse(productos) : PRODUCTOS_PREDEFINIDOS;
};

// Consumos
export const getConsumos = (): Consumo[] => {
  if (typeof window === 'undefined') return [];
  const consumos = localStorage.getItem(STORAGE_KEYS.CONSUMOS);
  return consumos ? JSON.parse(consumos) : [];
};

export const saveConsumo = (consumo: Consumo): void => {
  const consumos = getConsumos();
  const existingIndex = consumos.findIndex(c => c.id === consumo.id);
  
  if (existingIndex >= 0) {
    consumos[existingIndex] = consumo;
  } else {
    consumos.push(consumo);
  }
  
  localStorage.setItem(STORAGE_KEYS.CONSUMOS, JSON.stringify(consumos));
};

export const getConsumosPendientes = (): Consumo[] => {
  return getConsumos().filter(c => c.estado === 'pendiente');
};

export const getConsumosByCliente = (clienteId: string): Consumo[] => {
  return getConsumos().filter(c => c.clienteId === clienteId && c.estado === 'pendiente');
};

export const deleteConsumo = (consumoId: string): void => {
  const consumos = getConsumos();
  const consumosActualizados = consumos.filter(c => c.id !== consumoId);
  localStorage.setItem(STORAGE_KEYS.CONSUMOS, JSON.stringify(consumosActualizados));
};

export const deleteCliente = (clienteId: string): void => {
  const clientes = getClientes();
  const clientesActualizados = clientes.filter(c => c.id !== clienteId);
  localStorage.setItem(STORAGE_KEYS.CLIENTES, JSON.stringify(clientesActualizados));
  
  // También eliminar todos los consumos de este cliente
  const consumos = getConsumos();
  const consumosActualizados = consumos.filter(c => c.clienteId !== clienteId);
  localStorage.setItem(STORAGE_KEYS.CONSUMOS, JSON.stringify(consumosActualizados));
};

// Informes
export const getInformeDiario = (fecha: string): InformeDiario => {
  const consumos = getConsumos().filter(c => 
    c.estado === 'pagado' && 
    c.fechaPago?.startsWith(fecha)
  );
  
  const productosVendidos: { [key: string]: { nombre: string; cantidad: number; ingresos: number } } = {};
  let totalTanti = 0;
  let totalPosnet = 0;
  
  consumos.forEach(consumo => {
    consumo.items.forEach(item => {
      if (!productosVendidos[item.producto.id]) {
        productosVendidos[item.producto.id] = {
          nombre: item.producto.nombre,
          cantidad: 0,
          ingresos: 0
        };
      }
      productosVendidos[item.producto.id].cantidad += item.cantidad;
      productosVendidos[item.producto.id].ingresos += item.subtotal;
    });
    
    if (consumo.metodoPago === 'tanti') {
      totalTanti += consumo.total;
    } else if (consumo.metodoPago === 'posnet') {
      totalPosnet += consumo.total;
    }
  });
  
  return {
    fecha,
    productosVendidos,
    totalTanti,
    totalPosnet,
    totalGeneral: totalTanti + totalPosnet,
    ventasDetalladas: consumos.map(consumo => ({
      cliente: `${consumo.cliente.nombre} ${consumo.cliente.apellido}`,
      total: consumo.total,
      metodoPago: consumo.metodoPago || 'no especificado',
      fechaPago: consumo.fechaPago || '',
      items: consumo.items.map(item => ({
        producto: item.producto.nombre,
        cantidad: item.cantidad,
        subtotal: item.subtotal
      }))
    }))
  };
};

export const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export const formatDate = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const formatDateTime = (): string => {
  return new Date().toISOString();
};