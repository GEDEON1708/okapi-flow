'use client';

import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Package, Loader2, MapPin, CreditCard, Truck, CheckCircle, XCircle } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import Image from 'next/image';

interface Order {
  id: string;
  total: number;
  status: string;
  createdAt: string;
  trackingCode?: string;
  items: {
    id: string;
    quantity: number;
    price: number;
    size: string;
    color: string;
    product: {
      name: string;
      images: string[];
      slug: string;
    };
  }[];
}

const statusConfig: Record<string, { label: string; icon: any; color: string }> = {
  PENDING: { label: 'Pendente', icon: Package, color: 'text-yellow-600 bg-yellow-50' },
  PROCESSING: { label: 'Processando', icon: Loader2, color: 'text-blue-600 bg-blue-50' },
  PAID: { label: 'Pago', icon: CreditCard, color: 'text-green-600 bg-green-50' },
  SHIPPED: { label: 'Em Trânsito', icon: Truck, color: 'text-purple-600 bg-purple-50' },
  DELIVERED: { label: 'Entregue', icon: CheckCircle, color: 'text-green-600 bg-green-50' },
  CANCELLED: { label: 'Cancelado', icon: XCircle, color: 'text-red-600 bg-red-50' },
  REFUNDED: { label: 'Reembolsado', icon: XCircle, color: 'text-gray-600 bg-gray-50' },
};

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    if (session) {
      fetchOrders();
    }
  }, [session]);

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/user/orders');
      const data = await response.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Erro ao buscar pedidos:', error);
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  if (!session) {
    redirect('/auth/signin');
  }

  const filteredOrders =
    filter === 'all' ? orders : orders.filter((order) => order.status === filter);

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Meus Pedidos</h1>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-accent text-white'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            Todos ({orders.length})
          </button>
          {Object.entries(statusConfig).map(([key, config]) => {
            const count = orders.filter((o) => o.status === key).length;
            return (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === key
                    ? 'bg-accent text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {config.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {filter === 'all' ? 'Nenhum pedido encontrado' : 'Nenhum pedido com este status'}
            </h3>
            <p className="text-gray-600">
              Comece a explorar nossa coleção e faça seu primeiro pedido!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const StatusIcon = statusConfig[order.status]?.icon || Package;
              const statusStyle = statusConfig[order.status]?.color || '';
              const statusLabel = statusConfig[order.status]?.label || order.status;

              return (
                <div key={order.id} className="bg-white rounded-xl shadow-sm p-6">
                  {/* Header */}
                  <div className="flex flex-wrap justify-between items-start mb-4 pb-4 border-b">
                    <div>
                      <p className="text-sm text-gray-500">Pedido #{order.id.slice(-8)}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${statusStyle}`}>
                        <StatusIcon className="w-4 h-4" />
                        <span className="text-sm font-semibold">{statusLabel}</span>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-3 mb-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{item.product.name}</h4>
                          <p className="text-sm text-gray-600">
                            Cor: {item.color} • Tamanho: {item.size} • Qtd: {item.quantity}
                          </p>
                          <p className="text-sm font-semibold text-gray-800 mt-1">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex flex-wrap justify-between items-center pt-4 border-t">
                    <div>
                      {order.trackingCode && (
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Rastreio:</span> {order.trackingCode}
                        </p>
                      )}
                    </div>
                    <p className="text-xl font-bold text-gray-800">
                      Total: {formatPrice(order.total)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
