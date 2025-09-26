'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Banknote, Check } from 'lucide-react';
import { useCantinaContext } from '@/context/CantinaContext';

const PagoForm = () => {
  const [metodoPago, setMetodoPago] = useState<'tanti' | 'posnet' | null>(null);
  const [montoEntregado, setMontoEntregado] = useState('');
  const { consumoActual, procesarPago } = useCantinaContext();

  if (!consumoActual || consumoActual.items.length === 0) return null;

  const handlePago = () => {
    if (!metodoPago) return;

    const monto = metodoPago === 'tanti' ? parseFloat(montoEntregado) || 0 : undefined;
    
    if (metodoPago === 'tanti' && (!monto || monto < consumoActual.total)) {
      alert('El monto entregado debe ser mayor o igual al total');
      return;
    }

    procesarPago(metodoPago, monto);
    setMetodoPago(null);
    setMontoEntregado('');
  };

  const vuelto = metodoPago === 'tanti' && montoEntregado 
    ? Math.max(0, parseFloat(montoEntregado) - consumoActual.total)
    : 0;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Procesar Pago - Total: {consumoActual.total.toFixed(2)}€</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Button
            variant={metodoPago === 'tanti' ? 'default' : 'outline'}
            onClick={() => setMetodoPago('tanti')}
            className="h-16 flex flex-col items-center justify-center"
          >
            <Banknote className="w-6 h-6 mb-1" />
            Tanti (Efectivo)
          </Button>
          <Button
            variant={metodoPago === 'posnet' ? 'default' : 'outline'}
            onClick={() => setMetodoPago('posnet')}
            className="h-16 flex flex-col items-center justify-center"
          >
            <CreditCard className="w-6 h-6 mb-1" />
            Posnet (Tarjeta)
          </Button>
        </div>

        {metodoPago === 'tanti' && (
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">
                Monto entregado
              </label>
              <Input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={montoEntregado}
                onChange={(e) => setMontoEntregado(e.target.value)}
                className="text-lg p-3 h-12"
              />
            </div>
            {montoEntregado && (
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-lg">
                  <strong>Vuelto: {vuelto.toFixed(2)}€</strong>
                </div>
              </div>
            )}
          </div>
        )}

        {metodoPago && (
          <Button
            onClick={handlePago}
            className="w-full text-lg h-12 bg-green-600 hover:bg-green-700"
            disabled={metodoPago === 'tanti' && (!montoEntregado || parseFloat(montoEntregado) < consumoActual.total)}
          >
            <Check className="w-5 h-5 mr-2" />
            Confirmar Pago
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default PagoForm;