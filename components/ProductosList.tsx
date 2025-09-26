'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Plus } from 'lucide-react';
import { useCantinaContext } from '@/context/CantinaContext';

const ProductosList = () => {
  const [busqueda, setBusqueda] = useState('');
  const { productos, agregarProducto } = useCantinaContext();

  const productosFiltrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl">Productos</CardTitle>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Buscar producto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="pl-10 h-10"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {productosFiltrados.map(producto => (
            <Button
              key={producto.id}
              onClick={() => agregarProducto(producto)}
              className="h-20 flex flex-col items-center justify-center bg-green-600 hover:bg-green-700 text-white p-2"
            >
              <Plus className="w-5 h-5 mb-1" />
              <span className="text-sm font-medium text-center">{producto.nombre}</span>
              <span className="text-xs opacity-90">{producto.precio.toFixed(2)}€</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductosList;