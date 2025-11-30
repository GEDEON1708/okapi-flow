'use client';

import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { User, Package, Heart, Settings, Camera, Loader2 } from 'lucide-react';
import { useState, useRef } from 'react';
import { toast } from 'react-hot-toast';

export default function AccountPage() {
  const { data: session, status, update } = useSession();
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar tipo e tamanho
    if (!file.type.startsWith('image/')) {
      toast.error('Por favor, selecione uma imagem válida');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('A imagem deve ter no máximo 5MB');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/user/upload-avatar', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Erro ao fazer upload');

      const data = await response.json();
      
      // Atualizar sessão com nova imagem
      await update({ image: data.imageUrl });
      
      toast.success('Foto de perfil atualizada!');
    } catch (error) {
      console.error('Erro no upload:', error);
      toast.error('Erro ao atualizar foto de perfil');
    } finally {
      setUploading(false);
    }
  };

  const menuItems = [
    {
      icon: Package,
      title: 'Meus Pedidos',
      description: 'Acompanhe seus pedidos',
      href: '/account/orders',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Heart,
      title: 'Lista de Desejos',
      description: 'Produtos favoritos',
      href: '/account/wishlist',
      color: 'bg-red-50 text-red-600',
    },
    {
      icon: Settings,
      title: 'Configurações',
      description: 'Editar dados pessoais',
      href: '/account/settings',
      color: 'bg-gray-50 text-gray-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 relative">
                {session.user?.image ? (
                  <Image
                    src={session.user.image}
                    alt={session.user.name || 'Usuário'}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-accent text-white text-4xl font-bold">
                    {session.user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                )}
              </div>
              
              {/* Upload Button */}
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="absolute bottom-0 right-0 bg-accent text-white p-3 rounded-full shadow-lg hover:bg-accent/90 transition-colors disabled:opacity-50"
                aria-label="Alterar foto de perfil"
              >
                {uploading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Camera className="w-5 h-5" />
                )}
              </button>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            {/* Info */}
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {session.user?.name || 'Bem-vindo'}
              </h1>
              <p className="text-gray-600 mb-1">{session.user?.email}</p>
              <p className="text-sm text-gray-500">
                Membro desde {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-all group"
            >
              <div className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
