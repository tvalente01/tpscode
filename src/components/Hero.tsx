import { ArrowRight, TrendingUp, Clock, Star, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1920')] opacity-10 bg-cover bg-center" />

      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* TEXTO */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm font-medium">
                Transformação Digital com Resultado
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Empresas invisíveis
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                não vendem.
              </span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Criamos sites, estratégias digitais e soluções de automação para
              empresas que precisam ser vistas, lembradas e escolhidas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#contato"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all"
              >
                Quero aparecer mais
                <ArrowRight size={20} />
              </a>
              <a
                href="#processo"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-lg font-semibold hover:bg-white/20 transition-all"
              >
                Ver como trabalhamos
              </a>
            </div>

            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold mb-1">200+</div>
                <div className="text-sm text-gray-400">
                  Projetos entregues
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-1">98%</div>
                <div className="text-sm text-gray-400">
                  Clientes satisfeitos
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-1">3x</div>
                <div className="text-sm text-gray-400">
                  Crescimento médio
                </div>
              </div>
            </div>
          </div>

          {/* VÍDEO LOCAL */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-2xl z-10 pointer-events-none" />

            <video
              className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
              src="/videos/hero.mp4"
              autoPlay
              muted
              loop
              playsInline
            />

            {/* CARDS */}
            <div className="absolute top-8 -left-8 bg-white rounded-2xl shadow-2xl p-6 animate-float z-20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">
                    +340%
                  </div>
                  <div className="text-sm text-gray-600">
                    Crescimento
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 right-8 bg-white rounded-2xl shadow-2xl p-6 animate-float animation-delay-2000 z-20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">
                    24/7
                  </div>
                  <div className="text-sm text-gray-600">
                    Suporte
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 left-8 bg-white rounded-2xl shadow-2xl p-6 animate-float animation-delay-4000 z-20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-xl flex items-center justify-center">
                  <Star className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">
                    5.0
                  </div>
                  <div className="text-sm text-gray-600">
                    Avaliação
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 animate-bounce">
        <span className="text-sm">Role para descobrir</span>
        <ChevronDown size={24} />
      </div>
    </section>
  );
}
