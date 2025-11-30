'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter, useParams } from 'next/navigation';
import { Heart, X } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';
import { toast } from 'react-hot-toast';

export default function ProductPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [product, setProduct] = useState<any>(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  
  const addItem = useCartStore((state) => state.addItem);
  const router = useRouter();

  // Fetch product data
  useEffect(() => {
    if (!slug) return;
    
    async function fetchProduct() {
      try {
        const response = await fetch(`/api/products/${slug}`);
        const data = await response.json();
        setProduct(data);
        setSelectedColor(data.colors[0]);
        setSelectedSize(data.sizes[0]);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    }
    fetchProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      toast.error('Selecione cor e tamanho');
      return;
    }

    // Adicionar múltiplas vezes se quantidade > 1
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: `${product.id}-${selectedSize}-${selectedColor}`,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[selectedImage],
        size: selectedSize,
        color: selectedColor,
        weight: product.weight,
      });
    }

    toast.success(`${quantity} ${quantity === 1 ? 'produto adicionado' : 'produtos adicionados'} ao carrinho!`);
  };

  const incrementQuantity = () => setQuantity((prev) => Math.min(prev + 1, 10));
  const decrementQuantity = () => setQuantity((prev) => Math.max(prev - 1, 1));

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Olá! Gostaria de mais informações sobre: ${product.name}\nCor: ${selectedColor}\nTamanho: ${selectedSize}\nPreço: ${formatPrice(product.price)}`
    );
    window.open(`https://wa.me/5584999952710?text=${message}`, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Produto não encontrado</h2>
          <button
            onClick={() => router.push('/products')}
            className="text-primary hover:underline"
          >
            Voltar para produtos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Close Button */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Fechar e voltar"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-black rounded-lg overflow-hidden">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`Ver imagem ${idx + 1}`}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === idx ? 'border-primary' : 'border-gray-200'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Category */}
            <p className="text-sm text-accent font-semibold uppercase tracking-wider">
              {product.category}
            </p>

            {/* Title */}
            <h1 className="text-4xl font-serif text-gray-900">
              {product.name}
            </h1>

            {/* Price */}
            <div className="text-3xl font-semibold text-gray-900">
              {formatPrice(product.price)}
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* SKU */}
            <p className="text-sm text-gray-500">
              SKU: {product.sku}
            </p>

            {/* Color Selection */}
            <div>
              <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide">
                ESCOLHA A TONALIDADE
              </h3>
              <div className="flex gap-3">
                {product.colors.map((color: string) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor === color
                        ? 'border-gray-900 ring-2 ring-gray-300'
                        : 'border-gray-300 hover:border-gray-500'
                    } ${
                      color.toLowerCase() === 'preto' ? 'bg-black' :
                      color.toLowerCase() === 'branco' ? 'bg-white' :
                      color.toLowerCase() === 'azul' ? 'bg-blue-700' :
                      color.toLowerCase() === 'cinza' ? 'bg-gray-500' :
                      color.toLowerCase() === 'verde' ? 'bg-green-500' :
                      color.toLowerCase() === 'marrom' || color.toLowerCase() === 'castanho escuro' ? 'bg-amber-800' :
                      color.toLowerCase() === 'bege' ? 'bg-amber-200' : 'bg-gray-400'
                    }`}
                    title={color}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Selecionado: <span className="font-medium">{selectedColor}</span>
              </p>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide">
                ESCOLHA O TAMANHO
              </h3>
              <div className="flex gap-2">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 border-2 rounded-lg font-medium transition-all ${
                      selectedSize === size
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-300 hover:border-gray-500'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide">
                QUANTIDADE
              </h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  className="w-12 h-12 border-2 border-gray-300 rounded-lg font-bold text-xl hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  aria-label="Diminuir quantidade"
                >
                  -
                </button>
                <span className="text-2xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={incrementQuantity}
                  disabled={quantity >= 10}
                  className="w-12 h-12 border-2 border-gray-300 rounded-lg font-bold text-xl hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  aria-label="Aumentar quantidade"
                >
                  +
                </button>
                <span className="text-sm text-gray-500 ml-2">Máximo: 10 unidades</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                className="w-full bg-accent hover:bg-yellow-500 text-primary font-bold py-4 rounded-lg uppercase tracking-wide transition-colors"
              >
                ADICIONAR À SACOLA
              </button>
              
              <div className="flex gap-3">
                <button
                  className="flex-1 border-2 border-gray-300 hover:border-red-500 hover:text-red-500 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  <span className="font-medium">Favoritar</span>
                </button>
                
                <button
                  onClick={handleWhatsApp}
                  className="flex-1 border-2 border-gray-300 hover:border-green-500 hover:text-green-500 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span className="font-medium">WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="pt-6 border-t">
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
