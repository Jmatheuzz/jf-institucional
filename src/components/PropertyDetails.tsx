import React, { useEffect, useState } from 'react';
import { 
  MapPin, Bed, Bath, Square, Car, Wifi, Droplets, Zap, 
  Shield, Heart, Share2, Phone, Mail, Calculator, 
  ChevronLeft, ChevronRight, Star, Check, X
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const PropertyDetails = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('');
  const [property, setProperty] = useState()
function formatToBRL(valor) {
  if(!valor) valor = 0;
  console.log(valor);
  
  const numero = typeof valor === 'string' ? parseFloat(valor.replace(/\D/g, "")) / 100 : valor
  return numero.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}
  const { id } = useParams();

  useEffect(() => {
    async function getData(){
      const {data} = await axios.get(`http://localhost:8000/api/imoveis/public/${id}`);
      setProperty(data);
      console.log(data);
    }

    getData();
  }, []);

  const navigate = useNavigate()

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

 

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.fotos.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.fotos.length) % property.fotos.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {property && <>
      
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button  onClick={() => navigate('/')} className="flex items-center space-x-2 text-[#003636] hover:text-[#004646] transition-colors">
              <ChevronLeft size={20}/>
              <span>Voltar aos Imóveis</span>
            </button>
            {/* <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-full transition-colors ${
                  isLiked ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
              </button>
              <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                <Share2 size={20} />
              </button>
            </div> */}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="relative mb-8">
              <div className="relative h-96 rounded-xl overflow-hidden">
                <img 
                  src={property.fotos[currentImageIndex].url} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {property.tipo}
                  </span>
                </div>
                <button 
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {property.fotos.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              {/* Thumbnail Gallery */}
              <div className="flex space-x-2 mt-4 overflow-x-auto">
                {property.fotos.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      index === currentImageIndex ? 'border-[#003636]' : 'border-gray-200'
                    }`}
                  >
                    <img src={image.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Property Info */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <div className="flex items-center text-gray-500 mb-2">
                <MapPin size={16} className="mr-1" />
                <span>{property.endereco}</span>
              </div>
            
              
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-3xl font-bold text-[#003636]">{formatToBRL(property.valor)}</div>
                
                </div>
                <div className="flex items-center space-x-6 text-gray-600">
                  <div className="flex items-center">
                    <Bed size={20} className="mr-2" />
                    <span>{property.numero_quartos} quartos</span>
                  </div>
                  <div className="flex items-center">
                    <Bath size={20} className="mr-2" />
                    <span>{property.numero_banheiros} banheiros</span>
                  </div>
                  <div className="flex items-center">
                    <Square size={20} className="mr-2" />
                    <span>{property.area}m²</span>
                  </div>
                  {/* <div className="flex items-center">
                    <Car size={20} className="mr-2" />
                    <span>{property.parking} vagas</span>
                  </div> */}
                </div>
              </div>

              {/* Amenities */}
              {/* <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex flex-col items-center p-4 bg-gray-50 rounded-lg">
                    <amenity.icon className="text-[#003636] mb-2" size={24} />
                    <span className="text-sm text-gray-600 text-center">{amenity.label}</span>
                  </div>
                ))}
              </div> */}

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-[#003636] mb-4">Descrição</h3>
                <p className="text-gray-700 leading-relaxed">{property.descricao}</p>
              </div>

              {/* Features */}
              {/* <div>
                <h3 className="text-xl font-bold text-[#003636] mb-4">Características</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="text-emerald-500 mr-3" size={16} />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div> */}
            </div>

            {/* Neighborhood Filter */}
            {/* <div className="bg-[#003636] rounded-xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Imóveis Similares</h3>
              <p className="text-gray-200 mb-6">
                Encontre outros imóveis com características similares em Crateús
              </p>
              <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-colors">
                Ver Imóveis Similares
              </button>
            </div> */}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Agent Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <div className="flex items-center justify-between">
                  <a href="https://api.whatsapp.com/send?phone=5588993284635&fbclid=PAb21jcAOEuK5leHRuA2FlbQIxMQBzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAadmAlr784ZDycAvBQ6OMocpmBeGT1ZMmLMkcAMC6kkes_w18EVPVacXQWReDA_aem_zQ2b7kwUB--mQ0nvqn9V9w" target='_blank' className="bg-[#003636] hover:bg-[#004646] text-white px-6 py-2 rounded-lg transition-colors inline-block text-center">
                    Entrar em contato
                  </a>
                </div>
            </div>

            {/* Financing Calculator */}
            {/* <div className="bg-[#003636] rounded-xl p-6 text-white mb-8">
              <h3 className="text-lg font-bold mb-4">Simulação de Financiamento</h3>
              <p className="text-gray-200 mb-6">
                Simule seu financiamento pela Caixa e descubra as melhores condições.
              </p>
              <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
                <Calculator size={18} />
                <a href="/simulador" className="flex items-center space-x-2">
                  <span>Simular Financiamento</span>
                </a>
              </button>
            </div> */}

            {/* Quick Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-[#003636] mb-4">Informações Rápidas</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tipo:</span>
                  <span className="font-semibold">{property.tipo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Área:</span>
                  <span className="font-semibold">{property.area}m²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quartos:</span>
                  <span className="font-semibold">{property.numero_quartos}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Banheiros:</span>
                  <span className="font-semibold">{property.numero_banheiros}</span>
                </div>
                {/* <div className="flex justify-between">
                  <span className="text-gray-600">Vagas:</span>
                  <span className="font-semibold">{property.parking}</span>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      </>}
    </div>
  );
};

export default PropertyDetails;