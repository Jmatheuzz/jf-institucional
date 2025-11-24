import React from 'react';
import { MapPin, Bed, Bath, Square, Heart, Filter } from 'lucide-react';

const Properties = () => {
  const neighborhoods = [
    'Centro',
    'Cidade 200',
    'Ipase',
    'Centro',
    'Venâncios',
    'Ipase',
    'Cohab',
    'Vila Lobo',
    'Junco',
    'Bela Vista',
    'São Vicente',
    'Novo Horizonte',
    'Santa Luzia',
    'Maratoan'
  ];

  const properties = [
    {
      id: 1,
      type: "Venda Caixa",
      title: "Casa 3 Quartos - Centro",
      price: "R$ 280.000",
      location: "Centro, Crateús - CE",
      bedrooms: 3,
      bathrooms: 2,
      area: 120,
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 2,
      type: "Aluguel",
      title: "Apartamento 2 Quartos - Cidade 200",
      price: "R$ 1.800/mês",
      location: "Cidade 200, Crateús - CE",
      bedrooms: 2,
      bathrooms: 1,
      area: 65,
      image: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 3,
      type: "Venda Caixa",
      title: "Sobrado 4 Quartos - Ipase",
      price: "R$ 420.000",
      location: "Ipase, Crateús - CE",
      bedrooms: 4,
      bathrooms: 3,
      area: 180,
      image: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 4,
      type: "Aluguel",
      title: "Casa 2 Quartos - Centro",
      price: "R$ 2.500/mês",
      location: "Centro, Crateús - CE",
      bedrooms: 2,
      bathrooms: 2,
      area: 95,
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 5,
      type: "Venda Caixa",
      title: "Apartamento 3 Quartos - Venâncios",
      price: "R$ 320.000",
      bedrooms: 3,
      bathrooms: 2,
      area: 85,
      image: "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 6,
      type: "Aluguel",
      title: "Kitnet Moderna - Liberdade",
      price: "R$ 1.200/mês",
      location: "Liberdade, Crateús",
      bedrooms: 1,
      bathrooms: 1,
      area: 35,
      image: "https://images.pexels.com/photos/2029667/pexels-photo-2029667.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  return (
    <section id="imoveis" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#003636] mb-4">Imóveis em Destaque</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Confira nossa seleção de imóveis com as melhores oportunidades de compra e aluguel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div key={property.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    property.type === 'Venda Caixa' 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-blue-500 text-white'
                  }`}>
                    {property.type}
                  </span>
                </div>
                <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                  <Heart size={20} className="text-gray-600" />
                </button>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-gray-500 mb-2">
                  <MapPin size={16} className="mr-1" />
                  <span className="text-sm">{property.location}</span>
                </div>
                
                <h3 className="text-xl font-bold text-[#003636] mb-3">{property.title}</h3>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-gray-600">
                    <div className="flex items-center">
                      <Bed size={16} className="mr-1" />
                      <span className="text-sm">{property.bedrooms}</span>
                    </div>
                    <div className="flex items-center">
                      <Bath size={16} className="mr-1" />
                      <span className="text-sm">{property.bathrooms}</span>
                    </div>
                    <div className="flex items-center">
                      <Square size={16} className="mr-1" />
                      <span className="text-sm">{property.area}m²</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-[#003636]">{property.price}</div>
                  <a href={`/imovel/${property.id}`} className="bg-[#003636] hover:bg-[#004646] text-white px-6 py-2 rounded-lg transition-colors inline-block text-center">
                    Ver Detalhes
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Ver Todos os Imóveis
          </button>
        </div>
      </div>
    </section>
  );
};

export default Properties;