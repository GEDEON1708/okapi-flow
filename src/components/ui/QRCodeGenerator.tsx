'use client';

import QRCode from 'qrcode';
import { useState, useEffect } from 'react';

interface QRCodeGeneratorProps {
  value: string;
  className?: string;
}

export function QRCodeGenerator({ value, className }: QRCodeGeneratorProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (value) {
      const generateQRCode = async () => {
        try {
          setLoading(true);
          const url = await QRCode.toDataURL(value, {
            width: 256,
            margin: 2,
            color: {
              dark: '#000000',
              light: '#FFFFFF'
            },
            errorCorrectionLevel: 'M'
          });
          setQrCodeUrl(url);
        } catch (error) {
          console.error('Erro ao gerar QR Code:', error);
        } finally {
          setLoading(false);
        }
      };
      generateQRCode();
    }
  }, [value]);

  if (loading) {
    return (
      <div className={`w-64 h-64 flex items-center justify-center ${className}`}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    );
  }

  return (
    <div className={className}>
      {qrCodeUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img 
          src={qrCodeUrl} 
          alt="QR Code PIX" 
          className="w-64 h-64 mx-auto rounded-lg"
        />
      ) : (
        <div className="w-64 h-64 bg-gray-100 flex items-center justify-center rounded-lg">
          <span className="text-gray-500">Erro ao gerar QR Code</span>
        </div>
      )}
    </div>
  );
}