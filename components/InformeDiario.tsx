'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChartBar as BarChart3, TrendingUp, Banknote, CreditCard, Receipt } from 'lucide-react';
import { getInformeDiario, formatDate } from '@/lib/localStorage';

const InformeDiario = () => {
  const fechaHoy = formatDate();
  const informe = getInformeDiario(fechaHoy);
  const productosArray = Object.entries(informe.productosVendidos);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Informe Diario - {fechaHoy}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="font-medium">Total General</span>
              </div>
              <div className="text-2xl font-bold text-green-600">
                {informe.totalGeneral.toFixed(2)}€
              </div>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Banknote className="w-5 h-5 text-blue-600" />
                <span className="font-medium">Efectivo</span>
              </div>
              <div className="text-2xl font-bold text-blue-600">
                {informe.totalTanti.toFixed(2)}€
              </div>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CreditCard className="w-5 h-5 text-purple-600" />
                <span className="font-medium">Tarjeta</span>
              </div>
              <div className="text-2xl font-bold text-purple-600">
                {informe.totalPosnet.toFixed(2)}€
              </div>
            </div>
          </div>

          <Tabs defaultValue="productos" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="productos">Productos Vendidos</TabsTrigger>
              <TabsTrigger value="ventas">Ventas Detalladas</TabsTrigger>
            </TabsList>
            
            <TabsContent value="productos" className="mt-6">
              {productosArray.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Producto</TableHead>
                      <TableHead className="text-right">Cantidad</TableHead>
                      <TableHead className="text-right">Ingresos</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productosArray.map(([id, data]) => (
                      <TableRow key={id}>
                        <TableCell className="font-medium">{data.nombre}</TableCell>
                        <TableCell className="text-right">{data.cantidad}</TableCell>
                        <TableCell className="text-right font-mono">
                          {data.ingresos.toFixed(2)}€
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-gray-500 text-center py-8">
                  No hay productos vendidos para el día de hoy
                </p>
              )}
            </TabsContent>
            
            <TabsContent value="ventas" className="mt-6">
              {informe.ventasDetalladas.length > 0 ? (
                <div className="space-y-4">
                  {informe.ventasDetalladas.map((venta, index) => (
                    <Card key={index} className="border-l-4 border-l-green-500">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Receipt className="w-4 h-4 text-green-600" />
                            <span className="font-semibold">{venta.cliente}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              {venta.metodoPago === 'tanti' ? (
                                <Banknote className="w-4 h-4 text-blue-600" />
                              ) : (
                                <CreditCard className="w-4 h-4 text-purple-600" />
                              )}
                              <span className="text-sm capitalize">{venta.metodoPago}</span>
                            </div>
                            <span className="font-bold text-green-600">
                              {venta.total.toFixed(2)}€
                            </span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="space-y-1">
                          {venta.items.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex justify-between text-sm">
                              <span>{item.producto} × {item.cantidad}</span>
                              <span className="font-mono">{item.subtotal.toFixed(2)}€</span>
                            </div>
                          ))}
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                          {new Date(venta.fechaPago).toLocaleTimeString('es-ES')}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">
                  No hay ventas registradas para el día de hoy
                </p>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default InformeDiario;