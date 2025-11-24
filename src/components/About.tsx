import React from 'react';
import { Award, Users, Clock, Shield, Star, CheckCircle } from 'lucide-react';

const About = () => {
  const achievements = [
    { icon: Award, title: "Empresa Certificada", description: "Certificação CRECI ativa" },
    { icon: Users, title: "Equipe Especializada", description: "Corretores experientes" },
    { icon: Clock, title: "Atendimento Ágil", description: "Resposta em até 2 horas" },
    { icon: Shield, title: "Transações Seguras", description: "Contratos com segurança jurídica" }
  ];

  const differentials = [
    "Especialistas em financiamento pela Caixa Econômica Federal",
    "Acompanhamento completo do processo de compra e venda",
    "Gestão profissional de aluguéis com inquilinos qualificados",
    "Avaliação gratuita e precisa de imóveis",
    "Atendimento personalizado e humanizado",
    "Parcerias com as principais instituições financeiras"
  ];

  return (
    <section id="sobre" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <div>
            <h2 className="text-4xl font-bold text-[#003636] mb-6">
              Sobre a JF Imobiliária
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Há anos no mercado imobiliário, a JF Imobiliária se consolidou como 
              referência em vendas pela Caixa Econômica Federal e administração de aluguéis 
              em Crateús.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Nossa missão é realizar sonhos e conectar pessoas aos imóveis ideais, sempre 
              com transparência, agilidade e o melhor atendimento do mercado.
            </p>

            <div className="space-y-4 mb-8">
              {differentials.map((differential, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="text-emerald-500 mr-3 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700">{differential}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Star className="text-yellow-500" size={24} />
                <span className="text-lg font-semibold text-[#003636]">4.9/5</span>
              </div>
              <span className="text-gray-600">Avaliação dos clientes</span>
            </div>
          </div>

          {/* Right side - Achievements */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-[#003636] w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <achievement.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-[#003636] mb-2">{achievement.title}</h3>
                  <p className="text-gray-600">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;