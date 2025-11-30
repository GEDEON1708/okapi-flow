'use client';

export function DevelopmentBanner() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 text-center text-sm font-medium">
      🚀 Desenvolvido por{' '}
      <a
        href="https://okapi-code-forge.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold hover:underline"
      >
        Okapi Code
      </a>
      {' '}- Soluções em Desenvolvimento Web
    </div>
  );
}
