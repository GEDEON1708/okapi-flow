'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/utils';
import { toast } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, CreditCard, QrCode, Lock, Truck, MapPin, User, Phone, Mail } from 'lucide-react';
import Image from 'next/image';
import { QRCodeGenerator } from '@/components/ui/QRCodeGenerator';
import { PaymentBrands } from '@/components/ui/PaymentBrands';

const checkoutSchema = z.object({
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(10, 'Telefone inválido'),
  cpf: z.string().min(11, 'CPF inválido').max(11),
  zipCode: z.string().min(8, 'CEP inválido').max(8),
  street: z.string().min(3, 'Endereço inválido'),
  number: z.string().min(1, 'Número obrigatório'),
  complement: z.string().optional(),
  neighborhood: z.string().min(2, 'Bairro obrigatório'),
  city: z.string().min(2, 'Cidade obrigatória'),
  state: z.string().length(2, 'UF inválida'),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  
  useEffect(() => {
    // Esconder header e footer na página de checkout
    const header = document.querySelector('header') as HTMLElement;
    const footer = document.querySelector('footer') as HTMLElement;
    const mobileNav = document.querySelector('[class*="MobileBottomNav"]') as HTMLElement;
    
    if (header) header.style.display = 'none';
    if (footer) footer.style.display = 'none'; 
    if (mobileNav) mobileNav.style.display = 'none';
    
    return () => {
      if (header) header.style.display = '';
      if (footer) footer.style.display = '';
      if (mobileNav) mobileNav.style.display = '';
    };
  }, []);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit'>('credit');
  const [processing, setProcessing] = useState(false);
  const [loadingCep, setLoadingCep] = useState(false);
  const [pixData, setPixData] = useState<{ qrCode: string; qrCodeBase64: string } | null>(null);

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: session?.user?.name || '',
      email: session?.user?.email || '',
      phone: '',
      cpf: '',
      zipCode: '',
      street: '',
      number: '',
      complement: '',
      neighborhood: '',
      city: '',
      state: '',
    },
  });

  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart');
    }
  }, [items, router]);

  // Calcular valores
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  
  let progressiveDiscount = 0;
  if (totalQuantity >= 4) progressiveDiscount = 0.35;
  else if (totalQuantity >= 3) progressiveDiscount = 0.25;
  else if (totalQuantity >= 2) progressiveDiscount = 0.15;

  const discountAmount = subtotal * progressiveDiscount;
  const shippingCost = subtotal >= 299 ? 0 : 25;
  const total = subtotal - discountAmount + shippingCost;

  const handleCepBlur = async () => {
    const cep = form.getValues('zipCode');
    if (cep.length !== 8) return;

    setLoadingCep(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();

      if (!data.erro) {
        form.setValue('street', data.logradouro);
        form.setValue('neighborhood', data.bairro);
        form.setValue('city', data.localidade);
        form.setValue('state', data.uf);
      } else {
        toast.error('CEP não encontrado');
      }
    } catch (error) {
      toast.error('Erro ao buscar CEP');
    } finally {
      setLoadingCep(false);
    }
  };

  const onSubmit = async (data: CheckoutFormData) => {
    setProcessing(true);

    try {
      // Criar pedido
      const orderData = {
        customerName: data.name,
        customerEmail: data.email,
        customerPhone: data.phone,
        shippingAddress: {
          zipCode: data.zipCode,
          street: data.street,
          number: data.number,
          complement: data.complement,
          neighborhood: data.neighborhood,
          city: data.city,
          state: data.state,
        },
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          size: item.size,
          color: item.color,
        })),
        subtotal,
        discount: discountAmount,
        discountPercent: progressiveDiscount * 100,
        shipping: shippingCost,
        total,
        paymentMethod,
      };

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        throw new Error('Erro ao processar pedido');
      }

      const result = await response.json();

      if (paymentMethod === 'pix') {
        setPixData({
          qrCode: result.pixQrCode,
          qrCodeBase64: result.pixQrCodeBase64,
        });
        toast.success('Pedido criado! Pague com PIX para confirmar');
      } else {
        // Redirecionar para página de sucesso
        clearCart();
        toast.success('Pagamento processado com sucesso!');
        router.push(`/order-success?orderId=${result.orderId}`);
      }
    } catch (error) {
      console.error('Erro no checkout:', error);
      toast.error('Erro ao processar pagamento. Tente novamente.');
    } finally {
      setProcessing(false);
    }
  };

  if (pixData) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <QrCode className="w-16 h-16 text-accent mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Pague com PIX</h1>
            <p className="text-gray-600 mb-6">
              Escaneie o QR Code abaixo com o app do seu banco
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              {pixData.qrCode ? (
                <QRCodeGenerator value={pixData.qrCode} className="mx-auto" />
              ) : (
                <div className="w-64 h-64 mx-auto bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500">Gerando QR Code...</span>
                </div>
              )}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
              <p className="text-sm text-blue-800 mb-2 font-semibold">
                Código PIX Copia e Cola:
              </p>
              <code className="text-xs bg-white p-3 rounded block break-all text-gray-700">
                {pixData.qrCode}
              </code>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(pixData.qrCode);
                  toast.success('Código copiado!');
                }}
                className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-semibold"
              >
                Copiar Código
              </button>
            </div>

            <div className="text-2xl font-bold text-gray-800 mb-6">
              Total: {formatPrice(total)}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
              <p className="text-sm text-yellow-800">
                ⏰ O pagamento pode levar até 2 minutos para ser confirmado.
                Você receberá um email assim que o pagamento for processado.
              </p>
            </div>

            <button
              onClick={() => {
                clearCart();
                router.push('/account/orders');
              }}
              className="w-full bg-accent text-white py-3 rounded-xl font-semibold hover:bg-accent/90 transition-colors"
            >
              Acompanhar Pedido
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Finalizar Compra</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulário */}
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Dados Pessoais */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <User className="w-6 h-6" />
                  Dados Pessoais
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      {...form.register('name')}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none"
                      placeholder="Seu nome completo"
                    />
                    {form.formState.errors.name && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      {...form.register('email')}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none"
                      placeholder="seu@email.com"
                    />
                    {form.formState.errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Telefone *
                    </label>
                    <input
                      type="tel"
                      {...form.register('phone')}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none"
                      placeholder="(00) 00000-0000"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      CPF *
                    </label>
                    <input
                      type="text"
                      {...form.register('cpf')}
                      maxLength={11}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none"
                      placeholder="000.000.000-00"
                    />
                    {form.formState.errors.cpf && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.cpf.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Endereço de Entrega */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <MapPin className="w-6 h-6" />
                  Endereço de Entrega
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      CEP *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        {...form.register('zipCode')}
                        onBlur={handleCepBlur}
                        maxLength={8}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none"
                        placeholder="00000-000"
                      />
                      {loadingCep && (
                        <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 animate-spin text-accent" />
                      )}
                    </div>
                    {form.formState.errors.zipCode && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.zipCode.message}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Endereço *
                    </label>
                    <input
                      type="text"
                      {...form.register('street')}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none"
                      placeholder="Rua, Avenida..."
                    />
                    {form.formState.errors.street && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.street.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Número *
                    </label>
                    <input
                      type="text"
                      {...form.register('number')}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none"
                      placeholder="123"
                    />
                    {form.formState.errors.number && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.number.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Complemento
                    </label>
                    <input
                      type="text"
                      {...form.register('complement')}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none"
                      placeholder="Apto, Bloco..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Bairro *
                    </label>
                    <input
                      type="text"
                      {...form.register('neighborhood')}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none"
                      placeholder="Bairro"
                    />
                    {form.formState.errors.neighborhood && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.neighborhood.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Cidade *
                    </label>
                    <input
                      type="text"
                      {...form.register('city')}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none"
                      placeholder="Cidade"
                    />
                    {form.formState.errors.city && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.city.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      UF *
                    </label>
                    <input
                      type="text"
                      {...form.register('state')}
                      maxLength={2}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-accent focus:outline-none uppercase"
                      placeholder="SP"
                    />
                    {form.formState.errors.state && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.state.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Método de Pagamento */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <CreditCard className="w-6 h-6" />
                  Método de Pagamento
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('credit')}
                    className={`p-6 border-2 rounded-xl transition-all ${
                      paymentMethod === 'credit'
                        ? 'border-accent bg-accent/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <CreditCard className="w-8 h-8 mx-auto mb-3" />
                    <p className="font-bold text-gray-800">Cartão de Crédito</p>
                    <p className="text-sm text-gray-600 mt-1">Até 12x sem juros</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`p-6 border-2 rounded-xl transition-all ${
                      paymentMethod === 'pix'
                        ? 'border-accent bg-accent/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <QrCode className="w-8 h-8 mx-auto mb-3" />
                    <p className="font-bold text-gray-800">PIX</p>
                    <p className="text-sm text-gray-600 mt-1">Aprovação imediata</p>
                  </button>
                </div>

                {/* Logos das Bandeiras de Pagamento */}
                <div className="border-t border-gray-200 pt-6">
                  <PaymentBrands />
                </div>
              </div>

              {/* Botão Finalizar */}
              <button
                type="submit"
                disabled={processing}
                className="w-full bg-accent text-white py-4 rounded-xl font-bold hover:bg-accent/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processando...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Finalizar Pedido - {formatPrice(total)}
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Resumo do Pedido */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Resumo do Pedido</h2>

              {/* Produtos */}
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 line-clamp-1">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-600">
                        {item.color} • {item.size} • Qtd: {item.quantity}
                      </p>
                      <p className="text-sm font-bold text-gray-800">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Valores */}
              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({totalQuantity} itens)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                {progressiveDiscount > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Desconto ({(progressiveDiscount * 100).toFixed(0)}%)</span>
                    <span>- {formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-600">
                  <span>Frete</span>
                  <span>{shippingCost === 0 ? 'GRÁTIS' : formatPrice(shippingCost)}</span>
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between text-2xl font-bold text-gray-800">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              {/* Segurança */}
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-green-800">Compra Segura</p>
                    <p className="text-xs text-green-700 mt-1">
                      Seus dados estão protegidos com criptografia SSL 256-bit
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
