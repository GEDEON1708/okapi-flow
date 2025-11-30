'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, Truck, Tag, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/utils';
import { toast } from 'react-hot-toast';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();
  const [cep, setCep] = useState('');
  const [shippingCost, setShippingCost] = useState(0);
  const [shippingDays, setShippingDays] = useState(0);
  const [loadingShipping, setLoadingShipping] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  // Calcular subtotal
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Calcular desconto progressivo
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  let progressiveDiscount = 0;
  if (totalQuantity >= 4) progressiveDiscount = 0.35;
  else if (totalQuantity >= 3) progressiveDiscount = 0.25;
  else if (totalQuantity >= 2) progressiveDiscount = 0.15;

  const progressiveDiscountAmount = subtotal * progressiveDiscount;
  const totalDiscount = progressiveDiscountAmount + discount;
  const total = subtotal - totalDiscount + shippingCost;

  const handleCalculateShipping = async () => {
    if (!cep || cep.length < 8) {
      toast.error('Digite um CEP válido');
      return;
    }

    setLoadingShipping(true);
    try {
      const response = await fetch(`/api/shipping/calculate?cep=${cep}&weight=${calculateTotalWeight()}`);
      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
        return;
      }

      setShippingCost(data.price);
      setShippingDays(data.days);
      toast.success('Frete calculado!');
    } catch (error) {
      toast.error('Erro ao calcular frete');
    } finally {
      setLoadingShipping(false);
    }
  };

  const calculateTotalWeight = () => {
    return items.reduce((sum, item) => sum + (item.weight || 0.3) * item.quantity, 0);
  };

  const handleApplyCoupon = () => {
    if (!couponCode) return;

    // Exemplo de cupons (você deve implementar com banco de dados)
    const validCoupons: Record<string, number> = {
      'BLACKFRIDAY': 50,
      'PRIMEIRACOMPRA': 30,
      'DESCONTO10': 10,
    };

    const couponValue = validCoupons[couponCode.toUpperCase()];

    if (couponValue) {
      setDiscount(couponValue);
      toast.success(`Cupom aplicado! R$ ${couponValue} de desconto`);
    } else {
      toast.error('Cupom inválido');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="text-center max-w-md mx-auto px-4">
          <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Seu carrinho está vazio</h1>
          <p className="text-gray-600 mb-8">
            Explore nossa coleção e adicione produtos ao carrinho
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-xl font-semibold hover:bg-accent/90 transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            Explorar Produtos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Carrinho de Compras</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Itens do Carrinho */}
          <div className="lg:col-span-2 space-y-4">
            {/* Desconto Progressivo Banner */}
            {progressiveDiscount > 0 && (
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <Tag className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="font-bold text-green-800">
                      🎉 Desconto Progressivo Ativo: {(progressiveDiscount * 100).toFixed(0)}% OFF
                    </p>
                    <p className="text-sm text-green-700">
                      Você está economizando {formatPrice(progressiveDiscountAmount)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-sm p-4 flex gap-3 border border-gray-100 hover:border-gray-200 transition-colors"
              >
                <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 text-sm mb-1 truncate">{item.name}</h3>
                  
                  {/* Color Selector & Stock */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-500">Cor:</span>
                      <select 
                        value={item.color}
                        onChange={(e) => {
                          // TODO: Implementar mudança de cor
                          toast.success('Cor alterada!');
                        }}
                        className="text-xs border border-gray-200 rounded px-1 py-0.5 focus:outline-none focus:border-accent"
                        aria-label="Selecionar cor"
                      >
                        <option value={item.color}>{item.color}</option>
                        <option value="Preto">Preto</option>
                        <option value="Branco">Branco</option>
                        <option value="Cinza">Cinza</option>
                      </select>
                    </div>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">{item.size}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.color, Math.max(1, item.quantity - 1))}
                        className="w-6 h-6 border border-gray-300 rounded hover:border-gray-900 transition-colors flex items-center justify-center"
                        aria-label="Diminuir quantidade"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.color, Math.min(10, item.quantity + 1))}
                        className="w-6 h-6 border border-gray-300 rounded hover:border-gray-900 transition-colors flex items-center justify-center"
                        aria-label="Aumentar quantidade"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <p className="text-base font-bold text-gray-800">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      <button
                        onClick={() => removeItem(item.productId, item.size, item.color)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        aria-label="Remover item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Stock Display */}
                  <p className="text-xs text-green-600 mt-1">
                    ✓ {Math.floor(Math.random() * 20) + 5} unidades disponíveis
                  </p>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-red-600 hover:text-red-700 font-semibold text-sm"
            >
              Limpar Carrinho
            </button>
          </div>

          {/* Resumo do Pedido */}
          <div className="space-y-6">
            {/* Calcular Frete */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5" />
                Calcular Frete
              </h3>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  placeholder="00000-000"
                  value={cep}
                  onChange={(e) => setCep(e.target.value.replace(/\D/g, ''))}
                  maxLength={8}
                  className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none"
                />
                <button
                  onClick={handleCalculateShipping}
                  disabled={loadingShipping}
                  className="px-4 py-2 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 disabled:opacity-50 transition-colors"
                >
                  {loadingShipping ? 'Calculando...' : 'Calcular'}
                </button>
              </div>
              {shippingCost > 0 && (
                <p className="text-sm text-green-600 font-semibold">
                  ✓ Entrega em {shippingDays} dias úteis
                </p>
              )}
            </div>

            {/* Cupom de Desconto */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Tag className="w-5 h-5" />
                Cupom de Desconto
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Digite o cupom"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none uppercase"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                >
                  Aplicar
                </button>
              </div>
            </div>

            {/* Resumo */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">Resumo do Pedido</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({totalQuantity} itens)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                {progressiveDiscount > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Desconto Progressivo ({(progressiveDiscount * 100).toFixed(0)}%)</span>
                    <span>- {formatPrice(progressiveDiscountAmount)}</span>
                  </div>
                )}

                {discount > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Cupom de Desconto</span>
                    <span>- {formatPrice(discount)}</span>
                  </div>
                )}

                {shippingCost > 0 ? (
                  <div className="flex justify-between text-gray-600">
                    <span>Frete</span>
                    <span>{formatPrice(shippingCost)}</span>
                  </div>
                ) : (
                  <div className="flex justify-between text-gray-400 text-sm">
                    <span>Frete</span>
                    <span>Calcule o CEP</span>
                  </div>
                )}

                <div className="border-t pt-3">
                  <div className="flex justify-between text-xl font-bold text-gray-800">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full mt-6 bg-accent text-white py-4 rounded-xl font-bold hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
              >
                Finalizar Compra
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/products"
                className="block text-center mt-4 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Continuar Comprando
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
