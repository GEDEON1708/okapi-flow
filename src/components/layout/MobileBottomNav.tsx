'use client';

import { Home, Search, ShoppingBag, User, Heart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';

export function MobileBottomNav() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const cartItemsCount = useCartStore((state) => state.items.length);
  const wishlistItemsCount = useWishlistStore((state) => state.items.length);

  const navItems = [
    {
      href: '/',
      icon: Home,
      label: 'Início',
      isActive: pathname === '/',
    },
    {
      href: '/products',
      icon: Search,
      label: 'Buscar',
      isActive: pathname === '/products',
    },
    {
      href: '/cart',
      icon: ShoppingBag,
      label: 'Carrinho',
      isActive: pathname === '/cart',
      badge: cartItemsCount > 0 ? cartItemsCount : undefined,
    },
    {
      href: '/account/wishlist',
      icon: Heart,
      label: 'Favoritos',
      isActive: pathname === '/account/wishlist',
      badge: wishlistItemsCount > 0 ? wishlistItemsCount : undefined,
    },
    {
      href: session ? '/account' : '/auth/signin',
      icon: User,
      label: session ? 'Conta' : 'Entrar',
      isActive: pathname.startsWith('/account') || pathname.startsWith('/auth'),
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-2 py-1 md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center p-2 min-w-0 flex-1"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={`relative p-2 rounded-xl transition-all duration-200 ${
                  item.isActive 
                    ? 'bg-accent text-white' 
                    : 'text-gray-600 hover:text-accent hover:bg-accent/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                
                {/* Badge */}
                {item.badge && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
                  >
                    {item.badge > 9 ? '9+' : item.badge}
                  </motion.div>
                )}
              </motion.div>
              
              <span className={`text-xs mt-1 font-medium transition-colors ${
                item.isActive ? 'text-accent' : 'text-gray-600'
              }`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}