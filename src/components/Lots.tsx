import React, { useEffect, useState } from 'react';
import { MapPin, Square, Heart, Filter, TreePine } from 'lucide-react';
import axios from 'axios';

const Lots = () => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('');
  const [lotes, setLotes] = useState([]);

  useEffect(() => {
    async function getData(){
      const {data} = await axios.get('http://localhost:8000/api/imoveis/public?tipo=Lote');
      setLotes(data);
      console.log(data);
    }

    getData();
  }, []);


  const filteredLots = lotes

  return (
    <section className="py-20 bg-gray-50" id='lotes'>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003636] mb-4">Lotes</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Encontre o terreno ideal para construir seu sonho em Crateús. Lotes com documentação em dia e infraestrutura completa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredLots.map((lot) => (
            <div key={lot.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative">
                <img 
                  src={lot.fotos[0].url} 
                  alt={lot.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Lote
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-gray-500 mb-2">
                  <MapPin size={16} className="mr-1" />
                  <span className="text-sm">{lot.endereco}</span>
                </div>
              
                
                <div className="flex items-center mb-4">
                  <div className="flex items-center text-gray-600">
                    <Square size={16} className="mr-1" />
                    <span className="text-sm">{lot.area}m²</span>
                  </div>
                </div>

                {/* Features */}
                {/* <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {lot.features.map((feature, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div> */}
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-[#003636]">{lot.valor}</div>
                  <a href="https://api.whatsapp.com/send?phone=5588993284635&fbclid=PAb21jcAOEuK5leHRuA2FlbQIxMQBzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAadmAlr784ZDycAvBQ6OMocpmBeGT1ZMmLMkcAMC6kkes_w18EVPVacXQWReDA_aem_zQ2b7kwUB--mQ0nvqn9V9w" target='_blank' className="bg-[#003636] hover:bg-[#004646] text-white px-6 py-2 rounded-lg transition-colors inline-block text-center">
                    Entrar em contato
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredLots.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Nenhum lote disponível.</p>
            {/* <button 
              onClick={() => setSelectedNeighborhood('')}
              className="mt-4 text-[#003636] hover:text-[#004646] font-semibold"
            >
              Ver todos os lotes
            </button> */}
          </div>
        )}

        {/* <div className="text-center mt-12">
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Ver Todos os Lotes
          </button>
        </div> */}
      </div>
    </section>
  );
};

export default Lots;