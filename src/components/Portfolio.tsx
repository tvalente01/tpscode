export default function Portfolio() {
  const projects = [
    {
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'E-commerce de Moda',
      result: 'Aumento de 340% nas vendas online',
      tag: 'Website + Marketing',
    },
    {
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Plataforma SaaS',
      result: '10.000+ usuários em 6 meses',
      tag: 'App Web + Automação',
    },
    {
      image: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Imobiliária Premium',
      result: '200% mais leads qualificados',
      tag: 'Website + SEO',
    },
    {
      image: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Clínica Médica',
      result: 'Agendamento 100% automatizado',
      tag: 'Sistema + Integração',
    },
    {
      image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Rede de Restaurantes',
      result: 'App de delivery próprio',
      tag: 'App Mobile + Sistema',
    },
    {
      image: 'https://images.pexels.com/photos/159844/cellular-education-classroom-159844.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Escola Online',
      result: '5.000+ alunos ativos',
      tag: 'Plataforma EAD',
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-semibold rounded-full mb-4">
            Nosso Portfólio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Projetos que transformaram
            <br />
            negócios
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Cada projeto é uma história de sucesso. Veja alguns trabalhos que entregamos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-200 mb-4">{project.result}</p>
                  <span className="inline-block px-3 py-1 bg-blue-600 rounded-full text-xs font-semibold">
                    {project.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contato"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all"
          >
            Ver mais projetos
          </a>
        </div>
      </div>
    </section>
  );
}
