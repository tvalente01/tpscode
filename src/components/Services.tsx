import { Globe, TrendingUp, Zap, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: 'Criação de Sites',
      description: 'Sites rápidos, profissionais e pensados para vender. Seu site precisa trabalhar por você, não só existir.',
      features: [
        'Design profissional e moderno',
        'Otimizado para Google (SEO)',
        '100% responsivo',
        'Foco em conversão de vendas',
        'Velocidade de carregamento',
      ],
      price: 'A partir de R$ 2.500',
      featured: false,
    },
    {
      icon: TrendingUp,
      title: 'Marketing Digital',
      description: 'Marketing feito para atrair clientes reais, não curtidas irrelevantes. Estratégia que converte.',
      features: [
        'Google Ads estratégicos',
        'SEO e conteúdo otimizado',
        'Email marketing automatizado',
        'Gestão de redes sociais',
        'Análise e otimização contínua',
      ],
      price: 'A partir de R$ 1.500/mês',
      featured: true,
    },
    {
      icon: Zap,
      title: 'Automação & Apps',
      description: 'Automatizamos tarefas repetitivas e desenvolvemos soluções sob medida para seu negócio crescer.',
      features: [
        'Integração de sistemas',
        'Automação de processos',
        'Apps web e mobile customizados',
        'Dashboards e relatórios',
        'Redução de custos operacionais',
      ],
      price: 'Sob consulta',
      featured: false,
    },
  ];

  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-semibold rounded-full mb-4">
            Nossos Serviços
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tudo que você precisa para
            <br />
            dominar o digital
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all hover:-translate-y-2 ${
                service.featured
                  ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-600 shadow-xl'
                  : 'bg-white border-2 border-gray-200 hover:border-blue-600 hover:shadow-xl'
              }`}
            >
              {service.featured && (
                <div className="absolute top-8 right-8 px-3 py-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-semibold rounded-full">
                  Mais Popular
                </div>
              )}

              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="text-white" size={32} />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <span className="text-blue-600 font-bold mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-gray-200 flex items-center justify-between">
                <span className="text-xl font-bold text-gray-900">{service.price}</span>
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all"
                >
                  Solicitar orçamento
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
