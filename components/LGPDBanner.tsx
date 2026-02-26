import React, { useState, useEffect } from 'react';

export const LGPDBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('serrapadel_cookie_consent');
    if (!consent) {
      // Small delay to ensure it doesn't flash instantly on load
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('serrapadel_cookie_consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50 p-4 md:p-6 transition-transform duration-500 transform translate-y-0">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-600 flex-1">
          <p>
            Utilizamos cookies para melhorar sua experiência, personalizar conteúdo e analisar nosso tráfego. 
            Ao continuar navegando, você concorda com a nossa <a href="#" className="text-vibrant font-semibold hover:underline">Política de Privacidade</a> e <a href="#" className="text-vibrant font-semibold hover:underline">Política de Cookies</a>.
          </p>
        </div>
        <div className="flex-shrink-0 w-full md:w-auto">
          <button 
            onClick={acceptCookies}
            className="w-full md:w-auto bg-vibrant hover:bg-vibrant-hover text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            Aceitar e continuar
          </button>
        </div>
      </div>
    </div>
  );
};