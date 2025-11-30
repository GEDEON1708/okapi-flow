import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/product/ProductCard';
import Link from 'next/link';

export const metadata = {
  title: 'Produtos - Okapi Flow',
  description: 'Explore nossa coleção completa de moda masculina premium',
};

interface SearchParams {
  category?: string;
  discount?: string;
  featured?: string;
  new?: string;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  // Construir filtros
  const where: any = { inStock: true };

  if (searchParams.category) {
    where.category = { has: searchParams.category };
  }

  if (searchParams.discount === 'true') {
    where.discount = { gt: 0 };
  }

  if (searchParams.featured === 'true') {
    where.featured = true;
  }

  // Buscar produtos
  const products = await prisma.product.findMany({
    where,
    orderBy: searchParams.new === 'true'
      ? { createdAt: 'desc' }
      : { createdAt: 'asc' },
    take: 50,
  });

  // Categorias para filtro
  const categories = [
    { name: 'Todos', value: null },
    { name: 'Camisetas', value: 'Camisetas Premium' },
    { name: 'Polos', value: 'Polos' },
    { name: 'Camisas', value: 'Camisas' },
    { name: 'Bermudas', value: 'Bermudas' },
    { name: 'Calças', value: 'Calças' },
    { name: 'Casacos', value: 'Casacos & Blazers' },
    { name: 'Acessórios', value: 'Acessórios' },
  ];

  // Título dinâmico baseado na categoria
  const getCategoryTitle = () => {
    if (searchParams.discount === 'true') return 'Produtos em Promoção';
    if (searchParams.featured === 'true') return 'Produtos em Destaque';
    if (searchParams.new === 'true') return 'Novidades';
    if (searchParams.category) {
      // Mapear categorias para títulos corretos
      const categoryTitles: { [key: string]: string } = {
        'Camisetas Premium': 'Camisetas',
        'Polos': 'Polos',
        'Camisas': 'Camisas',
        'Bermudas': 'Bermudas',
        'Calças': 'Calças',
        'Casacos & Blazers': 'Casacos',
        'Acessórios': 'Acessórios',
      };
      return categoryTitles[searchParams.category] || searchParams.category;
    }
    return 'Todos os Produtos';
  };

  const getCategoryDescription = () => {
    if (searchParams.discount === 'true') return 'Aproveite nossas melhores ofertas com descontos imperdíveis';
    if (searchParams.featured === 'true') return 'As peças mais populares e desejadas da nossa coleção';
    if (searchParams.new === 'true') return 'Confira os últimos lançamentos da nossa coleção';
    if (searchParams.category) return 'Explore nossa seleção cuidadosamente curada';
    return 'Explore toda nossa coleção de moda masculina premium';
  };

  // Cores e gradientes únicos para cada categoria com animação de onda
  const getCategoryGradient = () => {
    if (searchParams.discount === 'true') 
      return 'bg-gradient-to-r from-red-600 via-orange-500 via-pink-500 via-red-500 to-red-600';
    if (searchParams.featured === 'true') 
      return 'bg-gradient-to-r from-amber-400 via-yellow-400 via-orange-400 via-amber-500 to-amber-400';
    if (searchParams.new === 'true') 
      return 'bg-gradient-to-r from-green-500 via-emerald-500 via-teal-500 via-cyan-500 to-green-500';
    
    const categoryGradients: { [key: string]: string } = {
      'Camisetas Premium': 'bg-gradient-to-r from-blue-600 via-indigo-600 via-purple-600 via-blue-700 to-blue-600',
      'Polos': 'bg-gradient-to-r from-cyan-500 via-blue-500 via-indigo-500 via-blue-600 to-cyan-500',
      'Camisas': 'bg-gradient-to-r from-violet-600 via-purple-600 via-fuchsia-600 via-pink-600 to-violet-600',
      'Bermudas': 'bg-gradient-to-r from-orange-500 via-amber-500 via-yellow-500 via-orange-600 to-orange-500',
      'Calças': 'bg-gradient-to-r from-slate-700 via-gray-800 via-zinc-700 via-slate-800 to-slate-700',
      'Casacos & Blazers': 'bg-gradient-to-r from-emerald-600 via-teal-600 via-cyan-600 via-emerald-700 to-emerald-600',
      'Acessórios': 'bg-gradient-to-r from-rose-500 via-pink-500 via-fuchsia-500 via-rose-600 to-rose-500',
    };
    
    return categoryGradients[searchParams.category || ''] || 'bg-gradient-to-r from-blue-600 via-indigo-600 via-purple-600 via-blue-700 to-blue-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Banner da Categoria */}
      <div className={`${getCategoryGradient()} text-white py-12 mb-12 pt-[180px] relative overflow-hidden bg-[length:400%_400%] animate-gradient-wave`}>
        {/* Efeito de brilho sutil */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl font-bold mb-3 tracking-tight drop-shadow-lg">{getCategoryTitle()}</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto drop-shadow-md">
            {getCategoryDescription()}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Filters */}
        <div className="mb-10">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Categorias</h2>
          <div className="flex flex-wrap gap-3 mb-6">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.value ? `/products?category=${cat.value}` : '/products'}
                className={`px-6 py-3 rounded-full font-medium transition-all shadow-sm hover:shadow-md ${
                  (cat.value === null && !searchParams.category) ||
                  searchParams.category === cat.value
                    ? 'bg-primary text-white scale-105 shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Filtros</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products?discount=true"
              className={`px-6 py-3 rounded-full font-medium transition-all shadow-sm hover:shadow-md ${
                searchParams.discount === 'true'
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white scale-105 shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              🔥 Em Promoção
            </Link>
            <Link
              href="/products?featured=true"
              className={`px-6 py-3 rounded-full font-medium transition-all shadow-sm hover:shadow-md ${
                searchParams.featured === 'true'
                  ? 'bg-gradient-to-r from-accent to-yellow-500 text-primary scale-105 shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              ⭐ Destaques
            </Link>
            <Link
              href="/products?new=true"
              className={`px-6 py-3 rounded-full font-medium transition-all shadow-sm hover:shadow-md ${
                searchParams.new === 'true'
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white scale-105 shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              ✨ Novidades
            </Link>
          </div>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-8">
              <p className="text-gray-500 font-medium">
                {products.length} produto{products.length !== 1 ? 's' : ''} encontrado{products.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-600 text-lg mb-2 font-medium">
              Nenhum produto encontrado
            </p>
            <p className="text-gray-500 mb-6">
              Tente ajustar os filtros ou explore outras categorias
            </p>
            <Link
              href="/products"
              className="inline-block bg-primary text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all hover:shadow-lg font-medium"
            >
              Ver Todos os Produtos
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
