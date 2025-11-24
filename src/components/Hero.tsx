import React from 'react';
import { Search, Home, Key, TrendingUp } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="relative bg-gradient-to-br from-[#003636] to-[#004d4d] text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Encontre o <span className="text-emerald-300">Imóvel Ideal</span> para Você
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
            Especialistas em vendas pela Caixa Econômica Federal e aluguel de imóveis. 
            Transformamos sonhos em realidade há mais de 15 anos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="#imoveis" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2">
              <Search size={20} />
              <span>Ver Imóveis</span>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center justify-center mb-4">
                <Home className="text-emerald-300" size={32} />
              </div>
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-gray-200">Imóveis Vendidos</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center justify-center mb-4">
                <Key className="text-emerald-300" size={32} />
              </div>
              <div className="text-3xl font-bold mb-2">300+</div>
              <div className="text-gray-200">Aluguéis Ativos</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center justify-center mb-4">
                <TrendingUp className="text-emerald-300" size={32} />
              </div>
              <div className="text-3xl font-bold mb-2">15+</div>
              <div className="text-gray-200">Anos de Experiência</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;