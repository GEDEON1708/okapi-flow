'use client';

import { motion } from 'framer-motion';
import { Wrench, Clock, Settings, Zap, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function MaintenancePage() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Esconder header e footer
    const header = document.querySelector('header') as HTMLElement;
    const footer = document.querySelector('footer') as HTMLElement;
    const mobileNav = document.querySelector('[class*="MobileBottomNav"]') as HTMLElement;
    
    if (header) header.style.display = 'none';
    if (footer) footer.style.display = 'none'; 
    if (mobileNav) mobileNav.style.display = 'none';

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
      // Restaurar navegação
      if (header) header.style.display = '';
      if (footer) footer.style.display = '';
      if (mobileNav) mobileNav.style.display = '';
    };
  }, []);

  // Animated floating elements
  const FloatingElement = ({ delay, duration, children, className }: any) => (
    <motion.div
      className={`absolute ${className}`}
      animate={{
        y: [-20, 20, -20],
        rotate: [-5, 5, -5],
      }}
      transition={{
        duration: duration || 6,
        repeat: Infinity,
        delay: delay || 0,
      }}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Floating Background Elements */}
      <FloatingElement delay={0} duration={8} className="top-20 left-10 text-blue-200">
        <Settings className="w-16 h-16" />
      </FloatingElement>
      
      <FloatingElement delay={2} duration={10} className="top-40 right-20 text-purple-200">
        <Zap className="w-12 h-12" />
      </FloatingElement>
      
      <FloatingElement delay={4} duration={7} className="bottom-32 left-20 text-indigo-200">
        <RefreshCw className="w-14 h-14" />
      </FloatingElement>
      
      <FloatingElement delay={1} duration={9} className="bottom-20 right-16 text-blue-300">
        <Wrench className="w-10 h-10" />
      </FloatingElement>

      {/* Animated Background Circles */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-200/30 to-purple-200/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-indigo-200/40 to-blue-200/40 rounded-full blur-2xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Main Icon Animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: 'spring', 
              stiffness: 200, 
              damping: 15,
              delay: 0.3 
            }}
            className="mb-8"
          >
            <div className="relative inline-block">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl"
              >
                <Wrench className="w-16 h-16 text-white" />
              </motion.div>
              
              {/* Rotating Gears */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg"
              >
                <Settings className="w-6 h-6 text-white" />
              </motion.div>
              
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-2 -left-6 w-10 h-10 bg-green-400 rounded-full flex items-center justify-center shadow-lg"
              >
                <RefreshCw className="w-5 h-5 text-white" />
              </motion.div>
            </div>
          </motion.div>

          {/* Title Animation */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6"
          >
            Em Manutenção
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed"
          >
            Estamos trabalhando para trazer uma experiência ainda melhor para você! 
          </motion.p>

          {/* Features Being Updated */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-xl mb-8"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Melhorias em Andamento</h2>
            
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                className="flex items-start gap-3"
              >
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Zap className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Performance</h3>
                  <p className="text-sm text-gray-600">Otimizações de velocidade e carregamento</p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 }}
                className="flex items-start gap-3"
              >
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <RefreshCw className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Interface</h3>
                  <p className="text-sm text-gray-600">Novos recursos e melhor experiência</p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.6 }}
                className="flex items-start gap-3"
              >
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Settings className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Segurança</h3>
                  <p className="text-sm text-gray-600">Atualizações de segurança e estabilidade</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Time Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 shadow-xl text-white mb-8"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <Clock className="w-6 h-6" />
              <span className="text-lg font-semibold">Tempo Estimado</span>
            </div>
            
            <div className="text-3xl font-bold mb-2">
              {currentTime.toLocaleTimeString('pt-BR')}
            </div>
            
            <p className="text-blue-100">
              Previsão de retorno: Algumas horas
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
            className="bg-white/60 backdrop-blur-lg rounded-xl p-6 shadow-lg"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Precisa de Ajuda?
            </h3>
            <p className="text-gray-600 mb-4">
              Nossa equipe está disponível para atendimento por WhatsApp
            </p>
            
            <motion.a
              href="https://wa.me/5584999952710"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-600 transition-colors shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
              </svg>
              Falar no WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}