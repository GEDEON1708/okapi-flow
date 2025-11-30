export function PaymentBrands() {
  return (
    <div className="space-y-4">
      {/* Cartões de Crédito */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Cartões de Crédito</h4>
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#1A1F71"/>
              <text x="20" y="16" textAnchor="middle" fill="white" fontSize="8" fontFamily="Arial, sans-serif" fontWeight="bold">VISA</text>
            </svg>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#FF5F00"/>
              <circle cx="15" cy="12" r="7" fill="#FF5F00" opacity="0.8"/>
              <circle cx="25" cy="12" r="7" fill="#EB001B" opacity="0.8"/>
              <text x="20" y="21" textAnchor="middle" fill="#000" fontSize="4" fontFamily="Arial, sans-serif" fontWeight="bold">Mastercard</text>
            </svg>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#00579F"/>
              <text x="20" y="16" textAnchor="middle" fill="white" fontSize="6" fontFamily="Arial, sans-serif" fontWeight="bold">ELO</text>
            </svg>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#0066CC"/>
              <text x="20" y="16" textAnchor="middle" fill="white" fontSize="5" fontFamily="Arial, sans-serif" fontWeight="bold">AMEX</text>
            </svg>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#6C2C91"/>
              <text x="20" y="16" textAnchor="middle" fill="white" fontSize="5" fontFamily="Arial, sans-serif" fontWeight="bold">HIPER</text>
            </svg>
          </div>
        </div>
      </div>

      {/* PIX */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Pagamento Instantâneo</h4>
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#32BCAD"/>
              <polygon points="20,8 24,12 20,16 16,12" fill="white"/>
              <text x="20" y="21" textAnchor="middle" fill="#32BCAD" fontSize="4" fontFamily="Arial, sans-serif" fontWeight="bold">PIX</text>
            </svg>
          </div>
        </div>
      </div>

      {/* Transportadoras */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Entrega</h4>
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#FFD700"/>
              <text x="20" y="16" textAnchor="middle" fill="#000" fontSize="6" fontFamily="Arial, sans-serif" fontWeight="bold">PAC</text>
            </svg>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#FF6B35"/>
              <text x="20" y="16" textAnchor="middle" fill="white" fontSize="5" fontFamily="Arial, sans-serif" fontWeight="bold">SEDEX</text>
            </svg>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#9146FF"/>
              <text x="20" y="16" textAnchor="middle" fill="white" fontSize="5" fontFamily="Arial, sans-serif" fontWeight="bold">JADLOG</text>
            </svg>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#00A859"/>
              <text x="20" y="16" textAnchor="middle" fill="white" fontSize="5" fontFamily="Arial, sans-serif" fontWeight="bold">TOTAL</text>
            </svg>
          </div>
        </div>
      </div>

      {/* Segurança */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Segurança</h4>
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm flex items-center gap-1">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span className="text-xs font-medium text-gray-700">SSL 256-bit</span>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-sm">
            <svg viewBox="0 0 40 24" className="w-10 h-6">
              <rect width="40" height="24" rx="4" fill="#0070BA"/>
              <text x="20" y="16" textAnchor="middle" fill="white" fontSize="4" fontFamily="Arial, sans-serif" fontWeight="bold">MercadoPago</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}