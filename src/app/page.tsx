import { HeroSection } from '@/components/home/HeroSection';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const FeaturesSection = dynamic(() => import('@/components/home/FeaturesSection').then(mod => ({ default: mod.FeaturesSection })), {
  ssr: true
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      
      {/* Featured Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Categorias em Destaque</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 sm:gap-4 md:hidden">
            {[
              { name: 'Camisetas', href: '/products?category=Camisetas Premium', icon: '👕' },
              { name: 'Polos', href: '/products?category=Polos', icon: '🏌️' },
              { name: 'Camisas', href: '/products?category=Camisas', icon: '👔' },
              { name: 'Bermudas', href: '/products?category=Bermudas', icon: '🩳' },
              { name: 'Calças', href: '/products?category=Calças', icon: '👖' },
              { name: 'Casacos', href: '/products?category=Casacos & Blazers', icon: '🧥' },
              { name: 'Acessórios', href: '/products?category=Acessórios', icon: '⌚' },
            ].map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center gap-2 border-2 border-transparent hover:border-accent aspect-square p-3"
              >
                <span className="text-2xl sm:text-3xl">{category.icon}</span>
                <h3 className="text-xs sm:text-sm font-semibold text-gray-800 group-hover:text-accent transition-colors text-center leading-tight">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>

          {/* Desktop horizontal scroll */}
          <div className="hidden md:flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
            {[
              { name: 'Camisetas', href: '/products?category=Camisetas Premium', icon: '👕' },
              { name: 'Polos', href: '/products?category=Polos', icon: '🏌️' },
              { name: 'Camisas', href: '/products?category=Camisas', icon: '👔' },
              { name: 'Bermudas', href: '/products?category=Bermudas', icon: '🩳' },
              { name: 'Calças', href: '/products?category=Calças', icon: '👖' },
              { name: 'Casacos', href: '/products?category=Casacos & Blazers', icon: '🧥' },
              { name: 'Acessórios', href: '/products?category=Acessórios', icon: '⌚' },
            ].map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group flex-shrink-0 w-40 h-40 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center gap-3 border-2 border-transparent hover:border-accent"
              >
                <span className="text-5xl">{category.icon}</span>
                <h3 className="text-base font-semibold text-gray-800 group-hover:text-accent transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Pronto para renovar seu guarda-roupa?</h2>
          <p className="text-xl mb-8 opacity-90">
            Aproveite nosso desconto progressivo e economize até 30%
          </p>
          <Link
            href="/products"
            className="inline-block bg-accent text-primary px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-lg"
          >
            Ver Todos os Produtos
          </Link>
        </div>
      </section>
    </>
  );
}
