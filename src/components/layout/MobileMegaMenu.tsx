'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, ShoppingBag, Search, User, Heart, Home } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';

interface MobileMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMegaMenu({ isOpen, onClose }: MobileMegaMenuProps) {
  const { data: session } = useSession();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const cartItemsCount = useCartStore((state) => state.items.length);
  const wishlistItemsCount = useWishlistStore((state) => state.items.length);

  const categories = [
    {
      name: 'Camisas',
      href: '/products?categoria=camisas',
      subcategories: [
        { name: 'Sociais', href: '/products?categoria=camisas&tipo=sociais' },
        { name: 'Polo', href: '/products?categoria=camisas&tipo=polo' },
        { name: 'Casuais', href: '/products?categoria=camisas&tipo=casuais' },
      ]
    },
    {
      name: 'Calças',
      href: '/products?categoria=calcas',
      subcategories: [
        { name: 'Jeans', href: '/products?categoria=calcas&tipo=jeans' },
        { name: 'Sociais', href: '/products?categoria=calcas&tipo=sociais' },
        { name: 'Chinos', href: '/products?categoria=calcas&tipo=chinos' },
      ]
    },
    {
      name: 'Blazers',
      href: '/products?categoria=blazers',
      subcategories: [
        { name: 'Slim', href: '/products?categoria=blazers&tipo=slim' },
        { name: 'Regular', href: '/products?categoria=blazers&tipo=regular' },
        { name: 'Esportivos', href: '/products?categoria=blazers&tipo=esportivos' },
      ]
    },
    {
      name: 'Acessórios',
      href: '/products?categoria=acessorios',
      subcategories: [
        { name: 'Gravatas', href: '/products?categoria=acessorios&tipo=gravatas' },
        { name: 'Cintos', href: '/products?categoria=acessorios&tipo=cintos' },
        { name: 'Relógios', href: '/products?categoria=acessorios&tipo=relogios' },
      ]
    }
  ];

  const quickActions = [
    {
      name: 'Início',
      href: '/',
      icon: Home,
      color: 'text-blue-600'
    },
    {
      name: 'Buscar',
      href: '/products',
      icon: Search,
      color: 'text-green-600'
    },
    {
      name: 'Carrinho',
      href: '/cart',
      icon: ShoppingBag,
      color: 'text-orange-600',
      badge: cartItemsCount > 0 ? cartItemsCount : undefined
    },
    {
      name: 'Favoritos',
      href: '/account/wishlist',
      icon: Heart,
      color: 'text-red-600',
      badge: wishlistItemsCount > 0 ? wishlistItemsCount : undefined
    },
    {
      name: session ? 'Conta' : 'Entrar',
      href: session ? '/account' : '/auth/signin',
      icon: User,
      color: 'text-purple-600'
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 md:hidden"
            onClick={onClose}
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 h-full w-80 bg-white z-50 shadow-2xl overflow-y-auto md:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Menu</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User Section */}
            {session && (
              <div className="p-4 bg-gradient-to-r from-accent to-accent/80 text-white">
                <p className="font-semibold">{session.user?.name}</p>
                <p className="text-sm opacity-90">{session.user?.email}</p>
              </div>
            )}

            {/* Quick Actions */}
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Acesso Rápido</h3>
              <div className="grid grid-cols-3 gap-3">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={action.name}
                      href={action.href}
                      onClick={onClose}
                      className="relative flex flex-col items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className={`${action.color} mb-1`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium text-gray-700">{action.name}</span>
                      
                      {action.badge && (
                        <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                          {action.badge > 9 ? '9+' : action.badge}
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Categories */}
            <div className="border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-700 p-4 pb-2">Categorias</h3>
              {categories.map((category) => (
                <div key={category.name}>
                  <button
                    onClick={() => setActiveCategory(
                      activeCategory === category.name ? null : category.name
                    )}
                    className="w-full flex items-center justify-between p-4 py-3 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-medium text-gray-900">{category.name}</span>
                    <ChevronRight 
                      className={`w-4 h-4 text-gray-400 transition-transform ${
                        activeCategory === category.name ? 'rotate-90' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {activeCategory === category.name && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden bg-gray-50"
                      >
                        <Link
                          href={category.href}
                          onClick={onClose}
                          className="block px-6 py-2 text-sm text-accent font-medium hover:bg-gray-100 transition-colors"
                        >
                          Ver Todos
                        </Link>
                        {category.subcategories.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            onClick={onClose}
                            className="block px-6 py-2 text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Account Actions */}
            {session && (
              <div className="border-t border-gray-200 p-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Minha Conta</h3>
                <div className="space-y-1">
                  <Link
                    href="/account"
                    onClick={onClose}
                    className="block p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    👤 Perfil
                  </Link>
                  <Link
                    href="/account/orders"
                    onClick={onClose}
                    className="block p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    📦 Pedidos
                  </Link>
                  <Link
                    href="/account/settings"
                    onClick={onClose}
                    className="block p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    ⚙️ Configurações
                  </Link>
                  <button
                    onClick={() => {
                      onClose();
                      signOut({ callbackUrl: '/' });
                    }}
                    className="w-full text-left p-3 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    🚪 Sair
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}