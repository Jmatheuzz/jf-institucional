import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg relative z-50">
      {/* Top bar */}
      <div className="bg-[#003636] text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span>(88) 99611-7008</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>jf.imobiliariacrateus@gmail.com</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <MapPin size={16} />
              <span>Crateús, CE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-[#003636] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">JF</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#003636]">JF Imobiliária</h1>
              <p className="text-sm text-gray-600">Compromisso e honestidade com seu sonho!</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-[#003636] transition-colors font-medium">
              Início
            </a>
            <a href="#imoveis" className="text-gray-700 hover:text-[#003636] transition-colors font-medium">
              Imóveis
            </a>
            <a href="#lotes" className="text-gray-700 hover:text-[#003636] transition-colors font-medium">
              Lotes
            </a>
            <a href="#sobre" className="text-gray-700 hover:text-[#003636] transition-colors font-medium">
              Sobre
            </a>
            <a href="#contato" className="text-gray-700 hover:text-[#003636] transition-colors font-medium">
              Contato
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t py-4">
            <nav className="flex flex-col space-y-4">
              <a href="#inicio" className="text-gray-700 hover:text-[#003636] transition-colors font-medium px-4 py-2">
                Início
              </a>
              <a href="#imoveis" className="text-gray-700 hover:text-[#003636] transition-colors font-medium px-4 py-2">
                Imóveis
              </a>
              <a href="#lotes" className="text-gray-700 hover:text-[#003636] transition-colors font-medium px-4 py-2">
                Lotes
              </a>
              <a href="#sobre" className="text-gray-700 hover:text-[#003636] transition-colors font-medium px-4 py-2">
                Sobre
              </a>
              <a href="#contato" className="text-gray-700 hover:text-[#003636] transition-colors font-medium px-4 py-2">
                Contato
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;