'use client';

import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw, Home, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Error:', error);
    // Esconder header e footer
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [error]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-red-50 via-pink-50 to-purple-50 flex items-center justify-center px-4 z-50">
      <div className="max-w-2xl mx-auto text-center">
        {/* Error Icon Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="mb-6"
        >
          <div className="relative inline-block">
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(239, 68, 68, 0.3)',
                  '0 0 40px rgba(239, 68, 68, 0.6)',
                  '0 0 20px rgba(239, 68, 68, 0.3)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-20 h-20 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center"
            >
              <AlertCircle className="w-10 h-10 text-white" />
            </motion.div>
            
            {/* Floating Error Code */}
            <motion.div
              animate={{ 
                y: [-5, 5, -5],
                rotate: [-2, 2, -2]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 bg-yellow-400 text-yellow-800 font-bold px-3 py-1 rounded-full text-sm"
            >
              ERROR
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl md:text-3xl font-bold text-gray-800 mb-4"
        >
          Algo deu errado! 😔
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-gray-600 mb-8"
        >
          Ocorreu um erro inesperado. Nossa equipe já foi notificada.
        </motion.p>

        {/* Error Details */}
        {error.digest && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-xl mb-8 max-w-md mx-auto"
          >
            <h3 className="font-semibold text-gray-800 mb-2">Código do Erro</h3>
            <code className="text-sm bg-gray-100 px-3 py-1 rounded font-mono text-red-600">
              {error.digest}
            </code>
            <p className="text-sm text-gray-600 mt-3">
              Use este código ao entrar em contato com o suporte.
            </p>
          </motion.div>
        )}

        {/* What Happened */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-lg mb-8"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">O que pode ter acontecido?</h3>
          <ul className="text-left space-y-2 text-gray-600 max-w-md mx-auto">
            <li>• Problema temporário no servidor</li>
            <li>• Conexão com banco de dados instável</li>
            <li>• Sobrecarga momentânea do sistema</li>
            <li>• Erro na aplicação</li>
          </ul>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
        >
          <motion.button
            onClick={reset}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 transition-all shadow-lg"
          >
            <RefreshCw className="w-5 h-5" />
            Tentar Novamente
          </motion.button>
          
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-white text-red-500 border-2 border-red-500 px-6 py-3 rounded-xl font-semibold hover:bg-red-500 hover:text-white transition-all shadow-lg"
          >
            <Home className="w-5 h-5" />
            Página Inicial
          </Link>
        </motion.div>

        {/* Support Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <MessageCircle className="w-6 h-6" />
            <h3 className="text-lg font-semibold">Precisa de Ajuda?</h3>
          </div>
          
          <p className="text-blue-100 mb-4">
            Se o problema persistir, entre em contato conosco
          </p>
          
          <motion.a
            href="https://wa.me/5584999952710"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors shadow-lg"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
            </svg>
            Falar no WhatsApp
          </motion.a>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-20 opacity-20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 border-2 border-red-300 rounded-full"
          />
        </div>
        
        <div className="absolute bottom-10 right-20 opacity-20">
          <motion.div
            animate={{ y: [-15, 15, -15] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="w-6 h-6 bg-gradient-to-r from-pink-400 to-red-400 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}