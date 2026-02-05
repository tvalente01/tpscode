import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              thcode
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#servicos" className="text-gray-600 hover:text-gray-900 transition-colors">
              Serviços
            </a>
            <a href="#processo" className="text-gray-600 hover:text-gray-900 transition-colors">
              Processo
            </a>
            <a href="#portfolio" className="text-gray-600 hover:text-gray-900 transition-colors">
              Portfólio
            </a>
            <a
              href="#contato"
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              Falar conosco
            </a>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-4">
              <a href="#servicos" className="text-gray-600 hover:text-gray-900 transition-colors">
                Serviços
              </a>
              <a href="#processo" className="text-gray-600 hover:text-gray-900 transition-colors">
                Processo
              </a>
              <a href="#portfolio" className="text-gray-600 hover:text-gray-900 transition-colors">
                Portfólio
              </a>
              <a
                href="#contato"
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all text-center"
              >
                Falar conosco
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
