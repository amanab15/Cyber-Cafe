'use client';

import { useEffect, useRef } from 'react';

export function QRCodeComponent() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Using a simple QR code library via CDN approach
    // Generate QR code pointing to the current website
    const generateQRCode = async () => {
      try {
        // Dynamic import of qrcode library
        const QRCode = (await import('qrcode')).default;
        
        if (canvasRef.current) {
          const websiteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://grahak-suraksha.com';
          
          QRCode.toCanvas(
            canvasRef.current,
            websiteUrl,
            {
              errorCorrectionLevel: 'H',
              type: 'image/webp',
              quality: 0.95,
              margin: 1,
              width: 280,
              color: {
                dark: '#1e3a8a', // primary blue
                light: '#f8fafc', // light background
              },
            },
            function (error: any) {
              if (error) console.error(error);
            }
          );
        }
      } catch (error) {
        console.error('QR Code generation error:', error);
      }
    };

    generateQRCode();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full max-w-xs h-auto rounded-lg border-4 border-primary/20 shadow-lg"
    />
  );
}
