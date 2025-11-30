'use client';

import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useWishlistStore } from '@/store/wishlist-store';
import { formatPrice } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, Trash2, Loader2 } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { toast } from 'react-hot-toast';

export default function WishlistPage() {
  const { data: session, status } = useSession();
  const { items, removeItem, clearWishlist } = useWishlistStore();
  const addItem = useCartStore((state) => state.addItem);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  if (!session) {
    redirect('/auth/signin');
  }

  const handleAddToCart = (item: any) => {
    // Adicionar com valores padrão
    addItem({
      id: `${item.id}-P-preto`,
      productId: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      size: 'P', // Tamanho padrão
      color: 'preto', // Cor padrão
      weight: 0.3,
    });
    toast.success('Produto adicionado ao carrinho!');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Lista de Desejos</h1>
            <p className="text-gray-600">{items.length} {items.length === 1 ? 'item' : 'itens'}</p>
          </div>
          {items.length > 0 && (
            <button
              onClick={clearWishlist}
              className="text-red-600 hover:text-red-700 font-semibold text-sm"
            >
              Limpar Lista
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <Heart className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Sua lista de desejos está vazia
            </h2>
            <p className="text-gray-600 mb-8">
              Adicione produtos aos favoritos para salvá-los aqui
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-xl font-semibold hover:bg-accent/90 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              Explorar Produtos
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all group"
              >
                <Link href={`/products/${item.slug}`} className="relative aspect-[3/4] block">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="p-4">
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-serif text-lg text-gray-800 hover:text-accent transition-colors line-clamp-2 mb-2 block"
                  >
                    {item.name}
                  </Link>

                  <p className="text-2xl font-bold text-gray-800 mb-4">
                    {formatPrice(item.price)}
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="flex-1 bg-accent text-white py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Adicionar
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                      aria-label="Remover da lista"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
