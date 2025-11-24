import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Phone, Mail, MapPin, Home } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#003636] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">JF</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">JF Imobiliária</h3>
                <p className="text-gray-300 text-sm">Compromisso e honestidade com seu sonho!</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Há anos realizando sonhos no mercado imobiliário. 
              Especialistas em vendas pela Caixa e administração de aluguéis.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Nossos Serviços</h4>
            <ul className="space-y-3">
              <li>
                <a href="#vendas" className="text-gray-300 hover:text-white transition-colors">
                  Vendas pela Caixa
                </a>
              </li>
              <li>
                <a href="#alugueis" className="text-gray-300 hover:text-white transition-colors">
                  Aluguel de Imóveis
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Avaliação Gratuita
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Financiamento
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Consultoria Imobiliária
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Administração Predial
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <a href="#inicio" className="text-gray-300 hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-gray-300 hover:text-white transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#imoveis" className="text-gray-300 hover:text-white transition-colors">
                  Imóveis
                </a>
              </li>
              <li>
                <a href="#contato" className="text-gray-300 hover:text-white transition-colors">
                  Contato
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Trabalhe Conosco
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone size={18} className="mt-1 text-emerald-400" />
                <div>
                  <p className="text-gray-300">(88) 99611-7008</p>
                  <p className="text-gray-300">(88) 3333-3333</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={18} className="mt-1 text-emerald-400" />
                <div>
                  <p className="text-gray-300">jf.imobiliariacrateus@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 text-emerald-400" />
                <div>
                  <p className="text-gray-300">Rua Coronel Totó, 906</p>
                  <p className="text-gray-300">Centro, Crateús - CE</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 mb-4 md:mb-0">
              <p>&copy; 2024 JF CONSULTORIA IMOBILIARIA LTDA. Todos os direitos reservados.</p>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                LGPD
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;