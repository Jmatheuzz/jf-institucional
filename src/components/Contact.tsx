import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contato" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#003636] mb-4">Entre em Contato</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estamos aqui para ajudar você a encontrar o imóvel ideal ou gerenciar seu patrimônio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-16 center">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-[#003636] mb-8">Informações de Contato</h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="bg-[#003636] p-3 rounded-full">
                  <Phone className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#003636] mb-1">Telefone</h4>
                  <p className="text-gray-600">(88) 99611-7008</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-[#003636] p-3 rounded-full">
                  <Mail className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#003636] mb-1">E-mail</h4>
                  <p className="text-gray-600">jf.imobiliariacrateus@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-[#003636] p-3 rounded-full">
                  <MapPin className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#003636] mb-1">Endereço</h4>
                  <p className="text-gray-600">Rua Coronel Totó, 906</p>
                  <p className="text-gray-600">Centro, Crateús - CE</p>
                  <p className="text-gray-600">CEP: 01234-567</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-[#003636] p-3 rounded-full">
                  <Clock className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#003636] mb-1">Horário de Funcionamento</h4>
                  <p className="text-gray-600">Segunda à Sexta: 7h às 18h</p>
                  <p className="text-gray-600">Sábado: 7h às 12h</p>
                  <p className="text-gray-600">Domingo: Fechado</p>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          {/* <div>
            <h3 className="text-2xl font-bold text-[#003636] mb-8">Envie sua Mensagem</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003636] focus:border-transparent transition-colors"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003636] focus:border-transparent transition-colors"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003636] focus:border-transparent transition-colors"
                    placeholder="(88) 99611-7008"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Assunto *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003636] focus:border-transparent transition-colors"
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="compra">Compra de Imóvel</option>
                    <option value="venda">Venda de Imóvel</option>
                    <option value="aluguel">Aluguel de Imóvel</option>
                    <option value="avaliacao">Avaliação Gratuita</option>
                    <option value="financiamento">Financiamento Caixa</option>
                    <option value="outros">Outros</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003636] focus:border-transparent transition-colors resize-none"
                  placeholder="Descreva o que você está procurando ou como podemos ajudar..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#003636] hover:bg-[#004646] text-white py-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <Send size={20} />
                <span>Enviar Mensagem</span>
              </button>
            </form>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Contact;