import React, { useState, useEffect } from 'react';
import { 
  Calculator, DollarSign, Calendar, Percent, 
  TrendingUp, FileText, CheckCircle, AlertCircle,
  Home, PiggyBank, Clock, Shield
} from 'lucide-react';

const FinancingSimulator = () => {
  const [formData, setFormData] = useState({
    propertyValue: '',
    downPayment: '',
    income: '',
    financingTerm: '360', // months
    interestRate: '9.75' // annual percentage
  });

  const [results, setResults] = useState({
    loanAmount: 0,
    monthlyPayment: 0,
    totalAmount: 0,
    totalInterest: 0,
    maxFinancing: 0,
    approved: false
  });

  const [showResults, setShowResults] = useState(false);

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

  const calculateFinancing = () => {
    const propertyValue = parseFloat(formData.propertyValue.replace(/[^\d]/g, '')) || 0;
    const downPayment = parseFloat(formData.downPayment.replace(/[^\d]/g, '')) || 0;
    const income = parseFloat(formData.income.replace(/[^\d]/g, '')) || 0;
    const months = parseInt(formData.financingTerm);
    const annualRate = parseFloat(formData.interestRate) / 100;
    const monthlyRate = annualRate / 12;

    // Loan amount
    const loanAmount = propertyValue - downPayment;

    // Monthly payment calculation (PMT formula)
    const monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                          (Math.pow(1 + monthlyRate, months) - 1);

    // Total amount and interest
    const totalAmount = monthlyPayment * months + downPayment;
    const totalInterest = totalAmount - propertyValue;

    // Maximum financing (30% of income rule)
    const maxMonthlyPayment = income * 0.3;
    const maxFinancing = maxMonthlyPayment * months / 
                        ((monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                         (Math.pow(1 + monthlyRate, months) - 1));

    // Approval check
    const approved = monthlyPayment <= maxMonthlyPayment && downPayment >= propertyValue * 0.2;

    setResults({
      loanAmount,
      monthlyPayment: isNaN(monthlyPayment) ? 0 : monthlyPayment,
      totalAmount: isNaN(totalAmount) ? 0 : totalAmount,
      totalInterest: isNaN(totalInterest) ? 0 : totalInterest,
      maxFinancing: isNaN(maxFinancing) ? 0 : maxFinancing,
      approved
    });

    setShowResults(true);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const handleInputChange = (field: string, value: string) => {
    if (field === 'propertyValue' || field === 'downPayment' || field === 'income') {
      // Format currency input
      const numericValue = value.replace(/[^\d]/g, '');
      const formattedValue = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(parseInt(numericValue) / 100 || 0);
      
      setFormData(prev => ({
        ...prev,
        [field]: formattedValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const requirements = [
    "Renda comprovada mínima de 3x o valor da parcela",
    "Entrada mínima de 20% do valor do imóvel",
    "CPF sem restrições no SPC/Serasa",
    "Idade entre 18 e 70 anos",
    "Residir no Brasil há pelo menos 2 anos"
  ];

  const benefits = [
    { icon: Percent, title: "Taxas Reduzidas", description: "As menores taxas do mercado" },
    { icon: Clock, title: "Até 35 Anos", description: "Prazo estendido para pagamento" },
    { icon: Shield, title: "Seguro Incluso", description: "Proteção para você e sua família" },
    { icon: Home, title: "Casa Verde e Amarela", description: "Subsídios governamentais disponíveis" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#003636] text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <Calculator className="mx-auto mb-6 text-emerald-300" size={64} />
            <h1 className="text-4xl font-bold mb-4">Simulador de Financiamento Caixa</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Simule seu financiamento habitacional e descubra as melhores condições 
              para realizar o sonho da casa própria em Crateús.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Simulator Form */}
          <div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-[#003636] mb-6">Dados para Simulação</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Valor do Imóvel *
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={formData.propertyValue}
                      onChange={(e) => handleInputChange('propertyValue', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003636] focus:border-transparent"
                      placeholder="R$ 0,00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Valor da Entrada *
                  </label>
                  <div className="relative">
                    <PiggyBank className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={formData.downPayment}
                      onChange={(e) => handleInputChange('downPayment', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003636] focus:border-transparent"
                      placeholder="R$ 0,00"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Mínimo 20% do valor do imóvel</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Renda Familiar Mensal *
                  </label>
                  <div className="relative">
                    <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={formData.income}
                      onChange={(e) => handleInputChange('income', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003636] focus:border-transparent"
                      placeholder="R$ 0,00"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prazo (anos)
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <select
                        value={formData.financingTerm}
                        onChange={(e) => handleInputChange('financingTerm', e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003636] focus:border-transparent"
                      >
                        <option value="240">20 anos</option>
                        <option value="300">25 anos</option>
                        <option value="360">30 anos</option>
                        <option value="420">35 anos</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Taxa de Juros (% a.a.)
                    </label>
                    <div className="relative">
                      <Percent className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="number"
                        step="0.01"
                        value={formData.interestRate}
                        onChange={(e) => handleInputChange('interestRate', e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#003636] focus:border-transparent"
                        placeholder="9.75"
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={calculateFinancing}
                  className="w-full bg-[#003636] hover:bg-[#004646] text-white py-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  <Calculator size={20} />
                  <span>Calcular Financiamento</span>
                </button>
              </div>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
              <h3 className="text-xl font-bold text-[#003636] mb-6">Requisitos para Financiamento</h3>
              <div className="space-y-3">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="text-emerald-500 mr-3 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">{requirement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Results and Benefits */}
          <div>
            {/* Results */}
            {showResults && (
              <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                <div className="flex items-center mb-6">
                  {results.approved ? (
                    <CheckCircle className="text-emerald-500 mr-3" size={24} />
                  ) : (
                    <AlertCircle className="text-red-500 mr-3" size={24} />
                  )}
                  <h3 className="text-xl font-bold text-[#003636]">
                    {results.approved ? 'Pré-aprovado!' : 'Ajustes Necessários'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Valor Financiado</div>
                    <div className="text-2xl font-bold text-[#003636]">
                      {formatCurrency(results.loanAmount)}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Parcela Mensal</div>
                    <div className="text-2xl font-bold text-[#003636]">
                      {formatCurrency(results.monthlyPayment)}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Total a Pagar</div>
                    <div className="text-2xl font-bold text-[#003636]">
                      {formatCurrency(results.totalAmount)}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Total de Juros</div>
                    <div className="text-2xl font-bold text-[#003636]">
                      {formatCurrency(results.totalInterest)}
                    </div>
                  </div>
                </div>

                {!results.approved && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <p className="text-red-700">
                      Para aprovação, ajuste a entrada ou aumente sua renda. 
                      Valor máximo de financiamento: {formatCurrency(results.maxFinancing)}
                    </p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-colors">
                    Solicitar Pré-Aprovação
                  </button>
                  <button className="flex-1 bg-[#003636] hover:bg-[#004646] text-white py-3 rounded-lg font-semibold transition-colors">
                    Falar com Especialista
                  </button>
                </div>
              </div>
            )}

            {/* Benefits */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h3 className="text-xl font-bold text-[#003636] mb-6">Vantagens do Financiamento Caixa</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <div className="bg-[#003636] p-2 rounded-full mr-4">
                      <benefit.icon className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#003636] mb-1">{benefit.title}</h4>
                      <p className="text-gray-600 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancingSimulator;