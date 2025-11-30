'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense, useEffect } from 'react';

function AuthErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  useEffect(() => {
    // Esconder header e footer
    const header = document.querySelector('header') as HTMLElement;
    const footer = document.querySelector('footer') as HTMLElement;
    const mobileNav = document.querySelector('[class*="MobileBottomNav"]') as HTMLElement;
    
    if (header) header.style.display = 'none';
    if (footer) footer.style.display = 'none'; 
    if (mobileNav) mobileNav.style.display = 'none';
    
    return () => {
      if (header) header.style.display = '';
      if (footer) footer.style.display = '';
      if (mobileNav) mobileNav.style.display = '';
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-8 w-8 rounded-full bg-red-100">
              <svg
                className="h-4 w-4 text-red-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h2 className="mt-4 text-lg font-bold text-gray-900">
              Erro na autenticação
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              {error === 'Configuration'
                ? 'Há um problema na configuração do servidor.'
                : error === 'AccessDenied'
                ? 'Acesso negado. Você não tem permissão para entrar.'
                : error === 'Verification'
                ? 'O token de verificação expirou ou já foi usado.'
                : 'Ocorreu um erro inesperado. Tente novamente.'}
            </p>
            <div className="mt-6">
              <Link
                href="/auth/signin"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                Tentar novamente
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthErrorPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
      <AuthErrorContent />
    </Suspense>
  );
}
