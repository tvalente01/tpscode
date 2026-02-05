import { Search, AlertTriangle, TrendingDown } from 'lucide-react';

export default function Problem() {
  const problems = [
    {
      icon: Search,
      title: 'Invisível no Google',
      description: 'Clientes não encontram você quando procuram seus serviços. Você existe, mas não aparece.',
      color: 'from-red-50 to-red-100',
      iconColor: 'text-red-600',
    },
    {
      icon: AlertTriangle,
      title: 'Site amador',
      description: 'Seu site não passa confiança. Visitantes entram e saem sem fazer contato.',
      color: 'from-orange-50 to-orange-100',
      iconColor: 'text-orange-600',
    },
    {
      icon: TrendingDown,
      title: 'Concorrentes na frente',
      description: 'Empresas menores que a sua parecem maiores porque investiram em digital.',
      color: 'from-yellow-50 to-yellow-100',
      iconColor: 'text-yellow-600',
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-semibold rounded-full mb-4">
            O Problema
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Seu negócio merece mais do que
            <br />
            está recebendo online
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${problem.color} rounded-xl flex items-center justify-center mb-6`}>
                <problem.icon className={problem.iconColor} size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{problem.title}</h3>
              <p className="text-gray-600 leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 border-l-4 border-blue-600 shadow-lg">
          <p className="text-xl text-gray-700">
            A verdade é dura:{' '}
            <strong className="text-gray-900">
              se você não aparece online, você não existe para 90% dos seus potenciais clientes.
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}
