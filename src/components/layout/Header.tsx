'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { ShoppingCart, User, Menu, X, Search, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { MobileMegaMenu } from './MobileMegaMenu';

const SearchModal = dynamic(() => import('@/components/modals/SearchModal').then(mod => ({ default: mod.SearchModal })), {
  ssr: false
});

const WishlistModal = dynamic(() => import('@/components/modals/WishlistModal').then(mod => ({ default: mod.WishlistModal })), {
  ssr: false
});

export function Header() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const cartItems = useCartStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);
  const openWishlist = useWishlistStore((state) => state.openModal);
  
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Verificar se está em páginas de conta
  const isAccountPage = pathname?.startsWith('/account');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Atalho de teclado para busca (Ctrl+K ou Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.user-menu-container')) {
        setUserMenuOpen(false);
      }
    };

    if (userMenuOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [userMenuOpen]);

  // Ocultar header durante autenticação
  if (status === 'loading') {
    return null;
  }

  const categories = [
    { name: 'Camisetas', href: '/products?category=Camisetas Premium' },
    { name: 'Polos', href: '/products?category=Polos' },
    { name: 'Camisas', href: '/products?category=Camisas' },
    { name: 'Bermudas', href: '/products?category=Bermudas' },
    { name: 'Calças', href: '/products?category=Calças' },
    { name: 'Casacos', href: '/products?category=Casacos & Blazers' },
    { name: 'Acessórios', href: '/products?category=Acessórios' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Black Friday Banner - Scrolling Ticker (Oculto em páginas de conta) */}
      {!isAccountPage && (
        <div className="bg-black text-white overflow-hidden py-2.5">
          <div className="animate-scroll whitespace-nowrap inline-block">
            <span className="inline-block px-8 text-sm font-bold">
              🔥 BLACK FRIDAY 🔥 Até 50% OFF 🛍️ FRETE GRÁTIS acima de R$ 299 ⚡ 
              Desconto Progressivo: 2 peças 15% OFF • 3 peças 25% OFF • 4+ peças 35% OFF 🎯 
              Parcelamento em até 12x sem juros 💳 BLACK FRIDAY 🔥 Até 50% OFF 🛍️ 
              FRETE GRÁTIS acima de R$ 299 ⚡ Desconto Progressivo: 2 peças 15% OFF • 3 peças 25% OFF • 4+ peças 35% OFF 🎯 
              Parcelamento em até 12x sem juros 💳
            </span>
            <span className="inline-block px-8 text-sm font-bold">
              🔥 BLACK FRIDAY 🔥 Até 50% OFF 🛍️ FRETE GRÁTIS acima de R$ 299 ⚡ 
              Desconto Progressivo: 2 peças 15% OFF • 3 peças 25% OFF • 4+ peças 35% OFF 🎯 
              Parcelamento em até 12x sem juros 💳 BLACK FRIDAY 🔥 Até 50% OFF 🛍️ 
              FRETE GRÁTIS acima de R$ 299 ⚡ Desconto Progressivo: 2 peças 15% OFF • 3 peças 25% OFF • 4+ peças 35% OFF 🎯 
              Parcelamento em até 12x sem juros 💳
            </span>
          </div>
        </div>
      )}

      <nav className={`transition-all duration-300 ${
        isAccountPage 
          ? 'bg-white shadow-md'
          : isScrolled 
            ? 'bg-white shadow-md' 
            : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <span className={`text-2xl font-serif font-bold transition-colors tracking-wide ${
                isAccountPage || isScrolled ? 'text-primary' : 'text-white drop-shadow-lg'
              }`}>
                Okapi Flow
              </span>
            </Link>

            {/* Desktop Categories - Horizontal (Oculto em páginas de conta) */}
            {!isAccountPage && (
              <div className="hidden lg:flex items-center space-x-5">
                {categories.map((category) => (
                  <Link
                    key={category.name}
                    href={category.href}
                    className={`font-medium transition-colors text-xs uppercase tracking-wide ${
                      isScrolled 
                        ? 'text-gray-700 hover:text-primary' 
                        : 'text-white hover:text-accent drop-shadow-md'
                    }`}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            {/* Desktop Search & Wishlist - Hide on mobile since they're in bottom nav */}
            <button 
              onClick={() => setSearchModalOpen(true)}
              className={`hidden md:block transition-all hover:scale-110 relative group ${
                isAccountPage || isScrolled 
                  ? 'text-gray-700 hover:text-primary' 
                  : 'text-white hover:text-accent'
              }`}
              aria-label="Buscar produtos"
            >
              <Search className="w-5 h-5" />
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Buscar (Ctrl+K)
              </span>
            </button>

            <button 
              onClick={openWishlist}
              className={`hidden md:block relative transition-colors ${
                isAccountPage || isScrolled 
                  ? 'text-gray-700 hover:text-primary' 
                  : 'text-white hover:text-accent'
              }`}
              aria-label="Lista de desejos"
            >
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </button>
            
            {session ? (
              <div className="relative user-menu-container">
                <button 
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`transition-all hover:scale-110 relative ${
                    isAccountPage || isScrolled 
                      ? 'text-gray-700 hover:text-primary' 
                      : 'text-white hover:text-accent'
                  } ${
                    userMenuOpen ? 'scale-110' : ''
                  }`}
                  aria-label="Menu do usuário"
                >
                  <User className="w-5 h-5" />
                  {userMenuOpen && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full"></span>
                  )}
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-2xl py-2 border border-gray-100 z-50 animate-scale-in">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-800 truncate">{session.user?.name || 'Usuário'}</p>
                      <p className="text-xs text-gray-500 truncate">{session.user?.email}</p>
                    </div>
                    <Link 
                      href="/account" 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      👤 Minha Conta
                    </Link>
                    <Link 
                      href="/account/orders" 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      📦 Meus Pedidos
                    </Link>
                    <Link 
                      href="/account/wishlist" 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      ❤️ Lista de Desejos
                    </Link>
                    <Link 
                      href="/account/settings" 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      ⚙️ Configurações
                    </Link>
                    <div className="border-t border-gray-100 my-2"></div>
                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        signOut({ callbackUrl: '/' });
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      🚪 Sair
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link 
                href="/auth/signin" 
                className={`hidden md:block transition-all hover:scale-110 ${
                  isAccountPage || isScrolled 
                    ? 'text-gray-700 hover:text-primary' 
                    : 'text-white hover:text-accent drop-shadow-md'
                }`}
                aria-label="Fazer login"
              >
                <User className="w-5 h-5" />
              </Link>
            )}

            <Link 
              href="/cart" 
              className={`hidden md:block relative transition-colors ${
                isAccountPage || isScrolled 
                  ? 'text-gray-700 hover:text-primary' 
                  : 'text-white hover:text-accent'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-primary text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              className={`lg:hidden transition-colors ${
                isAccountPage || isScrolled 
                  ? 'text-gray-700' 
                  : 'text-white'
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          </div>
        </div>

      </nav>

      {/* Modals */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
      <WishlistModal />
      
      {/* Mobile Mega Menu */}
      <MobileMegaMenu 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
      />
    </header>
  );
}
