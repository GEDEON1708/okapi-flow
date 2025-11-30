'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Home, RefreshCw, Search, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    // Esconder header e footer
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center px-4 z-50">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
          className="mb-6"
        >
          <div className="relative">
            {/* Main 404 Text */}
            <motion.h1
              animate={{ 
                textShadow: [
                  '0 0 20px rgba(249, 115, 22, 0.5)',
                  '0 0 40px rgba(249, 115, 22, 0.8)',
                  '0 0 20px rgba(249, 115, 22, 0.5)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent leading-none"
            >
              404
            </motion.h1>
            
            {/* Floating Warning Icon */}
            <motion.div
              animate={{ 
                y: [-10, 10, -10],
                rotate: [-5, 5, -5]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-2 -right-6 md:-right-8"
            >
              <AlertTriangle className="w-8 h-8 md:w-12 md:h-12 text-orange-500" />
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl md:text-2xl font-bold text-gray-800 mb-4"
        >
          Oops! Página Não Encontrada
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-gray-600 mb-8 max-w-md mx-auto"
        >
          A página que você está procurando pode ter sido movida, removida ou nunca existiu.
        </motion.p>

        {/* Search Suggestion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-xl mb-8 max-w-md mx-auto"
        >
          <div className="flex items-center gap-3 mb-3">
            <Search className="w-5 h-5 text-orange-500" />
            <span className="font-semibold text-gray-800">Que tal tentar isto?</span>
          </div>
          <ul className="text-left space-y-2 text-gray-600">
            <li>• Verifique se a URL foi digitada corretamente</li>
            <li>• Use nossa busca para encontrar produtos</li>
            <li>• Navegue pelas categorias</li>
            <li>• Volte à página inicial</li>
          </ul>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
        >
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg"
          >
            <Home className="w-5 h-5" />
            Página Inicial
          </Link>
          
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center gap-2 bg-white text-orange-500 border-2 border-orange-500 px-6 py-3 rounded-xl font-semibold hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105 shadow-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
          
          <button
            onClick={() => window.location.reload()}
            className="flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all transform hover:scale-105 shadow-lg"
          >
            <RefreshCw className="w-5 h-5" />
            Recarregar
          </button>
        </motion.div>

        {/* Popular Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="bg-white/50 backdrop-blur-sm rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Categorias Populares</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { name: 'Camisas', href: '/products?category=Camisas' },
              { name: 'Calças', href: '/products?category=Calças' },
              { name: 'Blazers', href: '/products?category=Blazers' },
              { name: 'Acessórios', href: '/products?category=Acessórios' },
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3 + index * 0.1 }}
              >
                <Link
                  href={category.href}
                  className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-lg font-medium hover:bg-orange-200 transition-colors"
                >
                  {category.name}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-orange-300 rounded-full border-dashed"
          />
        </div>
        
        <div className="absolute bottom-20 right-16 opacity-20">
          <motion.div
            animate={{ y: [-20, 20, -20] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-400 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}