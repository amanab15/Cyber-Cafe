'use client';

import { QRCodeComponent } from '@/components/qr-code';
import { Download, Share2 } from 'lucide-react';
import { useRef } from 'react';

export default function QRCodePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const downloadQRCode = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = 'grahak-suraksha-lucky-trading-qr.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary via-accent to-background pt-32 pb-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-6 mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-white">
            Website QR Code
          </h1>
          <p className="text-lg text-blue-100">
            Scan this code to visit Grahak Suraksha Kendra & Lucky Trading
          </p>
        </div>

        {/* QR Code Display */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl border-8 border-white shadow-2xl p-12">
          <div className="flex justify-center mb-8">
            <QRCodeComponent />
          </div>
          
          <div className="text-center space-y-4">
            <p className="text-gray-700 font-semibold">
              Share this code with your customers
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <button
                onClick={downloadQRCode}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-8 py-3 font-bold text-white hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Download className="h-5 w-5" />
                Download QR Code
              </button>
              <button
                onClick={() => navigator.share?.({ title: 'Visit our website', text: 'Scan this QR code to visit Grahak Suraksha Kendra & Lucky Trading' })}
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-primary px-8 py-3 font-bold text-primary hover:bg-primary hover:text-white transition-all duration-300"
              >
                <Share2 className="h-5 w-5" />
                Share
              </button>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-white">
            <h3 className="text-xl font-bold mb-4">Use This QR Code For:</h3>
            <ul className="space-y-2 text-blue-100">
              <li>✓ Business cards & flyers</li>
              <li>✓ Social media posts</li>
              <li>✓ Store signage</li>
              <li>✓ Marketing materials</li>
              <li>✓ Website links</li>
            </ul>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-white">
            <h3 className="text-xl font-bold mb-4">Contact Information:</h3>
            <ul className="space-y-2 text-blue-100">
              <li>📱 Phone: 9313946787</li>
              <li>📧 Email: luckytrading2026@gmail.com</li>
              <li>📍 Location: Golwadi Darwaja rd,<br /> Infront of Tirupati Complex</li>
              <li>🕐 Hours: Mon-Sat 9AM-8PM</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
