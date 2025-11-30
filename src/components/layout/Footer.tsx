'use client';

import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">Okapi Flow</h3>
            <p className="text-gray-300 text-sm mb-4">
              Moda masculina premium com atitude. Qualidade, estilo e sustentabilidade.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Loja</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/products" className="hover:text-accent transition-colors">
                  Todos os Produtos
                </Link>
              </li>
              <li>
                <Link href="/products?featured=true" className="hover:text-accent transition-colors">
                  Destaques
                </Link>
              </li>
              <li>
                <Link href="/products?discount=true" className="hover:text-accent transition-colors">
                  Promoções
                </Link>
              </li>
              <li>
                <Link href="/products?new=true" className="hover:text-accent transition-colors">
                  Lançamentos
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Suporte</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-accent transition-colors">
                  Entrega
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-accent transition-colors">
                  Trocas e Devoluções
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Okapi Flow VIP</h3>
            <p className="text-gray-300 text-sm mb-4">
              Receba ofertas exclusivas e novidades sobre moda masculina premium
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <button
                type="submit"
                className="w-full bg-accent text-primary font-bold py-2 rounded-lg hover:bg-yellow-500 transition-colors uppercase tracking-wide"
              >
                INSCREVER-SE
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-2">
              Não enviamos spam. Cancele quando quiser.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} Okapi Flow. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-accent transition-colors">
                Privacidade
              </Link>
              <Link href="/terms" className="hover:text-accent transition-colors">
                Termos de Uso
              </Link>
              <Link href="/cookies" className="hover:text-accent transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Okapi Code Banner */}
      <div className="bg-gradient-to-r from-primary via-accent to-primary py-3">
        <p className="text-center text-sm font-medium text-white">
          🚀 Desenvolvido por <span className="font-bold">Okapi Code</span> - Soluções em Desenvolvimento Web
        </p>
      </div>
    </footer>
  );
}
