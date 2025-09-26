export interface Cliente {
  id: string;
  nombre: string;
  apellido: string;
  fechaCreacion: string;
}

export interface Producto {
  id: string;
  nombre: string;
  precio: number;
}

export interface ItemConsumo {
  producto: Producto;
  cantidad: number;
  subtotal: number;
}

export interface Consumo {
  id: string;
  clienteId: string;
  cliente: Cliente;
  items: ItemConsumo[];
  total: number;
  fecha: string;
  estado: 'pendiente' | 'pagado';
  metodoPago?: 'tanti' | 'posnet';
  montoEntregado?: number;
  vuelto?: number;
  fechaPago?: string;
}

export interface InformeDiario {
  fecha: string;
  productosVendidos: {
    [productoId: string]: {
      nombre: string;
      cantidad: number;
      ingresos: number;
    };
  };
  totalTanti: number;
  totalPosnet: number;
  totalGeneral: number;
  ventasDetalladas: {
    cliente: string;
    total: number;
    metodoPago: string;
    fechaPago: string;
    items: {
      producto: string;
      cantidad: number;
      subtotal: number;
    }[];
  }[];
}