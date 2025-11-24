import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      role: "Compradora - Casa própria pela Caixa",
      content: "A JF Imobiliária tornou meu sonho da casa própria realidade. Todo o processo foi muito tranquilo e eles me ajudaram com toda a documentação da Caixa. Recomendo!",
      rating: 5,
      avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "João Santos",
      role: "Proprietário - Aluguel administrado",
      content: "Tenho 3 imóveis administrados pela JF há 2 anos. Sempre recebo o aluguel em dia e eles cuidam de tudo. Excelente gestão e transparência total.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Ana Oliveira",
      role: "Inquilina - Apartamento Centro",
      content: "Encontrei meu apartamento ideal através da JF. Atendimento rápido, contrato claro e sem burocracias desnecessárias. Muito profissionais!",
      rating: 5,
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Carlos Mendes",
      role: "Comprador - Financiamento Caixa",
      content: "Processo de financiamento foi muito mais fácil do que imaginava. A equipe da JF me orientou em cada etapa e consegui taxas excelentes.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#003636] mb-4">O Que Nossos Clientes Dizem</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A satisfação dos nossos clientes é nossa maior conquista. Veja alguns depoimentos reais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <Quote className="text-[#003636] opacity-50" size={32} />
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-500 fill-current" size={16} />
                ))}
              </div>
              
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-[#003636]">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 mb-6">
            Quer fazer parte dos nossos clientes satisfeitos?
          </p>
          <button className="bg-[#003636] hover:bg-[#004646] text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Entre em Contato
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;