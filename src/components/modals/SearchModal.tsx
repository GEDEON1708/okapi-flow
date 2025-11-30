'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Filter, Loader2, TrendingUp, Clock, Tag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useCallback } from 'react';
import { formatPrice } from '@/lib/utils';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  images: string[];
  category: string[];
}

const categories = [
  'Todos',
  'Camisetas',
  'Polos',
  'Camisas',
  'Bermudas',
  'Calças',
  'Casacos',
  'Acessórios',
];

const trendingSearches = [
  'Camisa Social',
  'Polo Esporte',
  'Jaqueta Couro',
  'Calça Jeans',
];

const recentSearches = ['Camiseta Premium', 'Relógio'];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const searchProducts = useCallback(async () => {
    if (searchTerm.length < 2) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        q: searchTerm,
        category: selectedCategory !== 'Todos' ? selectedCategory : '',
        minPrice: priceRange[0].toString(),
        maxPrice: priceRange[1].toString(),
      });

      const response = await fetch(`/api/products/search?${params}`);
      const data = await response.json();
      setResults(data.products || []);
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, [searchTerm, selectedCategory, priceRange]);

  useEffect(() => {
    const debounce = setTimeout(() => {
      searchProducts();
    }, 300);

    return () => clearTimeout(debounce);
  }, [searchProducts]);

  const handleClose = () => {
    setSearchTerm('');
    setResults([]);
    setSelectedCategory('Todos');
    setShowFilters(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-4xl bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl z-50 max-h-[85vh] flex flex-col mx-4 border border-gray-200/50"
          >
            {/* Header com gradiente */}
            <div className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5"></div>
              <div className="relative p-6 border-b border-gray-200/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative flex-1 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-accent transition-colors" />
                    <input
                      type="text"
                      placeholder="O que você está procurando?"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 text-lg placeholder:text-gray-400 transition-all shadow-sm"
                      autoFocus
                      aria-label="Campo de busca"
                    />
                  </div>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`p-4 rounded-2xl transition-all shadow-sm hover:scale-105 ${
                      showFilters 
                        ? 'bg-gradient-to-br from-accent to-yellow-500 text-white shadow-lg shadow-accent/25' 
                        : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200'
                    }`}
                    aria-label="Filtros"
                  >
                    <Filter className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleClose}
                    className="p-4 hover:bg-gray-100 rounded-2xl transition-all hover:scale-105 bg-white border border-gray-200"
                    aria-label="Fechar busca"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Sugestões rápidas quando não está buscando */}
                {searchTerm.length === 0 && !showFilters && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    {/* Buscas em alta */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-accent" />
                        <span className="text-sm font-semibold text-gray-700">Buscas em alta</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {trendingSearches.map((term) => (
                          <button
                            key={term}
                            onClick={() => setSearchTerm(term)}
                            className="px-3 py-1.5 bg-gradient-to-r from-accent/10 to-yellow-500/10 text-accent rounded-full text-sm hover:from-accent/20 hover:to-yellow-500/20 transition-all hover:scale-105 border border-accent/20"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    {/* Buscas recentes */}
                    {recentSearches.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-sm font-semibold text-gray-700">Recentes</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {recentSearches.map((term) => (
                            <button
                              key={term}
                              onClick={() => setSearchTerm(term)}
                              className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-all hover:scale-105"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>

              {/* Filters */}
              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 space-y-4">
                      {/* Categories */}
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                          Categoria
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {categories.map((category) => (
                            <button
                              key={category}
                              onClick={() => setSelectedCategory(category)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                selectedCategory === category
                                  ? 'bg-accent text-white'
                                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                              }`}
                            >
                              {category}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Price Range */}
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                          <Tag className="w-4 h-4 text-accent" />
                          Faixa de Preço
                        </label>
                        <div className="bg-gradient-to-r from-accent/10 to-yellow-500/10 rounded-xl p-4 space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-700">Mínimo: {formatPrice(priceRange[0])}</span>
                            <span className="text-sm font-medium text-gray-700">Máximo: {formatPrice(priceRange[1])}</span>
                          </div>
                          <div className="flex gap-4">
                            <input
                              type="range"
                              min="0"
                              max="1000"
                              value={priceRange[0]}
                              onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                              className="flex-1 accent-accent"
                              aria-label="Preço mínimo"
                            />
                            <input
                              type="range"
                              min="0"
                              max="1000"
                              value={priceRange[1]}
                              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                              className="flex-1 accent-accent"
                              aria-label="Preço máximo"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-transparent to-gray-50/50">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-40">
                  <div className="relative">
                    <Loader2 className="w-10 h-10 text-accent animate-spin" />
                    <div className="absolute inset-0 w-10 h-10 border-2 border-accent/20 rounded-full animate-ping"></div>
                  </div>
                  <p className="text-gray-500 mt-4 text-sm">Buscando produtos...</p>
                </div>
              ) : results.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-center">
                  <div className="relative mb-4">
                    <Search className="w-16 h-16 text-gray-300" />
                    <div className="absolute -right-2 -top-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium mb-1">
                    {searchTerm.length < 2
                      ? 'Comece sua busca'
                      : 'Nenhum produto encontrado'}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {searchTerm.length < 2
                      ? 'Digite pelo menos 2 caracteres'
                      : 'Tente usar termos diferentes'}
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold text-gray-800">{results.length}</span> {results.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {results.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={handleClose}
                          className="flex gap-4 p-4 bg-white rounded-2xl hover:shadow-lg transition-all group border border-gray-100 hover:border-accent/20"
                        >
                          <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100">
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-300"
                              sizes="96px"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-800 line-clamp-2 group-hover:text-accent transition-colors mb-1">
                              {product.name}
                            </h3>
                            <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">
                              {product.category[0]}
                            </p>
                            <div className="flex items-center justify-between">
                              <p className="text-lg font-bold bg-gradient-to-r from-accent to-yellow-600 bg-clip-text text-transparent">
                                {formatPrice(product.price)}
                              </p>
                              <span className="text-xs text-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                Ver detalhes →
                              </span>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
