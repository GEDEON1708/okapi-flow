'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Package, Truck, Loader2, MapPin, MessageCircle, Star, Download, Share2 } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams?.get('orderId') || '12345';
  const total = searchParams?.get('total') || '299.90';
  
  useEffect(() => {
    // Confetti effect
    const duration = 3000;
    const end = Date.now() + duration;
    const colors = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B'];

    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 pt-28 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6"
          >
            <CheckCircle className="w-12 h-12 text-green-600" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
          >
            Pedido Confirmado! 🎉
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-gray-600 mb-2"
          >
            Obrigado pela sua compra!
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-2xl shadow-lg p-6 inline-block"
          >
            <p className="text-sm text-gray-500 mb-1">Número do Pedido</p>
            <p className="text-2xl font-bold text-accent">#{orderId}</p>
            <p className="text-lg font-semibold text-gray-700 mt-2">R$ {total}</p>
          </motion.div>
        </motion.div>

        {/* Order Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Acompanhe seu Pedido</h2>
          
          <div className="flex items-center justify-between relative">
            <div className="absolute top-8 left-8 right-8 h-0.5 bg-gray-200"></div>
            <div className="absolute top-8 left-8 w-16 h-0.5 bg-green-500"></div>
            
            <div className="flex flex-col items-center relative z-10">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-3">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <p className="text-sm font-semibold text-green-600">Confirmado</p>
              <p className="text-xs text-gray-500 text-center">Pagamento aprovado</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-3">
                <Package className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-sm font-semibold text-gray-400">Preparando</p>
              <p className="text-xs text-gray-400 text-center">1-2 dias úteis</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-3">
                <Truck className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-sm font-semibold text-gray-400">Em Trânsito</p>
              <p className="text-xs text-gray-400 text-center">3-5 dias úteis</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-3">
                <MapPin className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-sm font-semibold text-gray-400">Entregue</p>
              <p className="text-xs text-gray-400 text-center">Em breve</p>
            </div>
          </div>
        </motion.div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Download className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Baixar Nota</h3>
            <p className="text-sm text-gray-600 mb-4">Visualize ou baixe sua nota fiscal</p>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Download
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
          >
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Suporte</h3>
            <p className="text-sm text-gray-600 mb-4">Precisa de ajuda? Fale conosco</p>
            <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
              Chat
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
          >
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Avaliar</h3>
            <p className="text-sm text-gray-600 mb-4">Sua opinião é importante</p>
            <button className="w-full bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700 transition-colors">
              Avaliar
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Share2 className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Compartilhar</h3>
            <p className="text-sm text-gray-600 mb-4">Mostre suas compras</p>
            <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors">
              Compartilhar
            </button>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/account/orders"
            className="bg-accent text-white px-8 py-4 rounded-xl font-semibold hover:bg-accent/90 transition-colors text-center"
          >
            Ver Meus Pedidos
          </Link>
          
          <Link
            href="/products"
            className="bg-white text-accent border-2 border-accent px-8 py-4 rounded-xl font-semibold hover:bg-accent hover:text-white transition-colors text-center"
          >
            Continuar Comprando
          </Link>
        </motion.div>

        {/* Thank You Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-gray-600">
            Obrigado por escolher a <span className="font-bold text-accent">Okapi Flow</span>! 💙
          </p>
          <p className="text-gray-500 mt-2">
            Sua confiança é nosso maior presente.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center pt-28">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-accent"></div>
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  );
}