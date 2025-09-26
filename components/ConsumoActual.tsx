'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';
import { useCantinaContext } from '@/context/CantinaContext';

const ConsumoActual = () => {
  const { consumoActual, clienteActual, actualizarCantidad, eliminarItem } = useCantinaContext();

  if (!clienteActual || !consumoActual) return null;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          {clienteActual.nombre} {clienteActual.apellido}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {consumoActual.items.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No hay productos en el consumo</p>
        ) : (
          <>
            {consumoActual.items.map(item => (
              <div key={item.producto.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <span className="font-medium">{item.producto.nombre}</span>
                  <div className="text-sm text-gray-500">
                    {item.producto.precio.toFixed(2)}€ × {item.cantidad} = {item.subtotal.toFixed(2)}€
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => actualizarCantidad(item.producto.id, item.cantidad - 1)}
                    disabled={item.cantidad <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <Input
                    type="number"
                    value={item.cantidad}
                    onChange={(e) => {
                      const cantidad = parseInt(e.target.value) || 1;
                      actualizarCantidad(item.producto.id, cantidad);
                    }}
                    className="w-16 text-center"
                    min="1"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => actualizarCantidad(item.producto.id, item.cantidad + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => eliminarItem(item.producto.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
            <div className="border-t pt-4">
              <div className="text-right">
                <span className="text-2xl font-bold text-green-600">
                  Total: {consumoActual.total.toFixed(2)}€
                </span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default ConsumoActual;