import React, { useEffect, useState } from 'react';
import { MapPin, Bed, Bath, Square, Heart, Filter } from 'lucide-react';
import axios from 'axios';

const PropertiesAlugar = () => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('');
  const [imoveis, setImoveis] = useState([]);

  useEffect(() => {
    async function getData(){
      const {data} = await axios.get('http://localhost:8000/api/imoveis/public?tipo=Imóvel%20para%20locação');
      setImoveis(data);
      console.log(data);
    }

    getData();
  }, []);


  function formatToBRL(valor) {
  if(!valor) valor = 0;
  console.log(valor);
  
  const numero = typeof valor === 'string' ? parseFloat(valor.replace(/\D/g, "")) / 100 : valor
  return numero.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

  const filteredProperties =imoveis

  return (
    <section id="imoveis" className="py-20 bg-white" id='imoveis'>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003636] mb-4">Locação de Imóveis</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Confira nossa seleção de imóveis com as melhores oportunidades de aluguel em Crateús.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {imoveis.map((property) => (
            <div key={property.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative">
                <img 
                  src={property.fotos[0]?.url} 
                  alt=""
                  className="w-full h-48 object-cover"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-gray-500 mb-2">
                  <MapPin size={16} className="mr-1" />
                  <span className="text-sm">{property.endereco}</span>
                </div>
                
      
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-gray-600">
                    <div className="flex items-center">
                      <Bed size={16} className="mr-1" />
                      <span className="text-sm">{property.numero_quartos}</span>
                    </div>
                    <div className="flex items-center">
                      <Bath size={16} className="mr-1" />
                      <span className="text-sm">{property.numero_banheiros}</span>
                    </div>
                    <div className="flex items-center">
                      <Square size={16} className="mr-1" />
                      <span className="text-sm">{property.area}m²</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-[#003636]">{formatToBRL(property.valor)}</div>
                  <a href={`/imovel/${property.id}`} className="bg-[#003636] hover:bg-[#004646] text-white px-6 py-2 rounded-lg transition-colors inline-block text-center">
                    Ver Detalhes
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Nenhum imóvel disponível.</p>
            {/* <button 
              onClick={() => setSelectedNeighborhood('')}
              className="mt-4 text-[#003636] hover:text-[#004646] font-semibold"
            >
              Ver todos os imóveis
            </button> */}
          </div>
        )}

        {/* <div className="text-center mt-12">
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Ver Todos os Imóveis
          </button>
        </div> */}
      </div>
    </section>
  );
};

export default PropertiesAlugar;