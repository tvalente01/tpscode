export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Diagnóstico',
      description: 'Entendemos seu negócio, mercado e concorrência. Identificamos o problema real, não o sintoma.',
      details: ['Análise de mercado', 'Audit digital completo', 'Identificação de oportunidades'],
    },
    {
      number: '02',
      title: 'Planejamento',
      description: 'Criamos a estratégia certa, sem exageros. Solução personalizada para seus objetivos e orçamento.',
      details: ['Estratégia customizada', 'Cronograma realista', 'Definição de KPIs'],
    },
    {
      number: '03',
      title: 'Execução',
      description: 'Colocamos em prática com foco total em resultado. Você acompanha cada etapa do processo.',
      details: ['Desenvolvimento ágil', 'Comunicação transparente', 'Testes rigorosos'],
    },
    {
      number: '04',
      title: 'Evolução',
      description: 'Monitoramos resultados e fazemos ajustes contínuos. Seu investimento melhora com o tempo.',
      details: ['Análise de performance', 'Otimização contínua', 'Suporte dedicado'],
    },
  ];

  return (
    <section id="processo" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-semibold rounded-full mb-4">
            Nosso Processo
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Como transformamos sua
            <br />
            presença digital
          </h2>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6 relative">
              {index < steps.length - 1 && (
                <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-cyan-600" />
              )}

              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg z-10">
                {step.number}
              </div>

              <div className="flex-1 bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{step.description}</p>
                <div className="flex flex-wrap gap-3">
                  {step.details.map((detail, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg"
                    >
                      • {detail}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
