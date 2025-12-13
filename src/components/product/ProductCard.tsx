'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, Heart } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useWishlistStore } from '@/store/wishlist-store';
import { toast } from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[0],
    });
    toast.success(inWishlist ? 'Removido dos favoritos' : 'Adicionado aos favoritos');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 relative w-full"
    >
      <Link href={`/products/${product.slug}`}>
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
            quality={60}
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
          />
          
          {/* Badge Destaque */}
          {product.featured && (
            <span className="absolute top-3 left-3 bg-black text-white px-3 py-1 text-xs font-bold uppercase tracking-wider z-10">
              DESTAQUE
            </span>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            <motion.div
              initial={{ scale: 0 }}
              whileHover={{ scale: 1.1 }}
              className="bg-white text-gray-800 p-3 rounded-full hover:bg-accent hover:text-white transition-colors"
            >
              <Eye className="w-5 h-5" />
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-serif text-base text-gray-800 mb-2 line-clamp-2 h-12">
            {product.name}
          </h3>
          
          {/* Price */}
          <div className="mb-3">
            <span className="text-lg font-bold text-gray-800">
              {formatPrice(product.price)}
            </span>
          </div>

          {/* Colors */}
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              {product.colors.slice(0, 3).map((color) => {
                const colorClasses: Record<string, string> = {
                  'preto': 'bg-black',
                  'branco': 'bg-white border-gray-300',
                  'azul': 'bg-blue-700',
                  'cinza': 'bg-gray-500',
                  'verde': 'bg-green-500',
                  'marrom': 'bg-amber-800',
                  'castanho escuro': 'bg-amber-800',
                  'bege': 'bg-amber-200',
                };
                const colorClass = colorClasses[color.toLowerCase()] || 'bg-gray-400';
                
                return (
                  <div
                    key={color}
                    className={`w-5 h-5 rounded-full border-2 border-gray-200 ${colorClass}`}
                    title={color}
                  />
                );
              })}
            </div>

            <button
              onClick={handleWishlistClick}
              className={`p-2 rounded-full transition-colors ${
                inWishlist
                  ? 'bg-red-50 text-red-500'
                  : 'bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500'
              }`}
              aria-label="Adicionar aos favoritos"
            >
              <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
