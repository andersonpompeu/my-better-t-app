"use client"
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Encontre o profissional
            <br />
            perfeito para você
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Conectamos você aos melhores profissionais para todos os tipos de
            <br />
            serviços. Qualidade garantida e preços justos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Ver todos Profissionais
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Cadastrar
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">10k+</div>
              <div className="text-gray-600">Profissionais</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">50k+</div>
              <div className="text-gray-600">Serviços realizados</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">4.8</div>
              <div className="text-gray-600">Avaliação média</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">100+</div>
              <div className="text-gray-600">Cidades atendidas</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Serviços em Destaque</h2>
          <p className="text-gray-600 text-center mb-12">
            Encontre profissionais de alta qualidade para os serviços mais procurados
          </p>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600"></div>
              <div className="p-6">
                <h3 className="font-semibold mb-2">Reforma e Reparos</h3>
                <div className="flex items-center mb-2">
                  <span className="text-yellow-400">★★★★★</span>
                  <span className="text-sm text-gray-600 ml-2">4.9 (234 avaliações)</span>
                </div>
                <p className="text-blue-600 font-semibold">A partir de R$ 150</p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600"></div>
              <div className="p-6">
                <h3 className="font-semibold mb-2">Limpeza Residencial</h3>
                <div className="flex items-center mb-2">
                  <span className="text-yellow-400">★★★★★</span>
                  <span className="text-sm text-gray-600 ml-2">4.8 (189 avaliações)</span>
                </div>
                <p className="text-blue-600 font-semibold">A partir de R$ 80</p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-purple-400 to-purple-600"></div>
              <div className="p-6">
                <h3 className="font-semibold mb-2">Jardinagem</h3>
                <div className="flex items-center mb-2">
                  <span className="text-yellow-400">★★★★★</span>
                  <span className="text-sm text-gray-600 ml-2">4.7 (156 avaliações)</span>
                </div>
                <p className="text-blue-600 font-semibold">A partir de R$ 120</p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-orange-400 to-orange-600"></div>
              <div className="p-6">
                <h3 className="font-semibold mb-2">Tecnologia</h3>
                <div className="flex items-center mb-2">
                  <span className="text-yellow-400">★★★★★</span>
                  <span className="text-sm text-gray-600 ml-2">4.9 (298 avaliações)</span>
                </div>
                <p className="text-blue-600 font-semibold">A partir de R$ 200</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Ver todos os serviços
            </button>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Como Funciona</h2>
          <p className="text-gray-600 text-center mb-12">
            É simples e rápido encontrar o profissional ideal para seu serviço
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
              </div>
              <h3 className="font-semibold mb-2">Descreva seu projeto</h3>
              <p className="text-gray-600">
                Conte-nos sobre o serviço que você precisa e receba orçamentos personalizados
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
              </div>
              <h3 className="font-semibold mb-2">Compare profissionais</h3>
              <p className="text-gray-600">
                Veja perfis, avaliações e orçamentos dos melhores profissionais
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
              </div>
              <h3 className="font-semibold mb-2">Contrate com segurança</h3>
              <p className="text-gray-600">
                Escolha o melhor e contrate com total segurança e garantia
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Professionals */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Profissionais em Destaque</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Conheça alguns dos nossos melhores profissionais</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card Carlos Silva */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-3xl font-bold">CS</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  Online
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Carlos Silva</h3>
                <p className="text-blue-600 font-semibold mb-2">Eletricista</p>
                <p className="text-gray-600 text-sm mb-4">Especialista em instalações elétricas residenciais e comerciais. +10 anos de experiência.</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="flex text-yellow-400 mr-2">
                      <span>★★★★★</span>
                    </div>
                    <span className="text-gray-600 text-sm">(4.9)</span>
                  </div>
                  <span className="text-green-600 font-bold">R$ 60/h</span>
                </div>
                
                <div className="flex gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">Elétrica</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Residencial</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">Comercial</span>
                </div>
                
                <div className="flex gap-2">
                   <Link href="/profissional" className="flex-1">
                     <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                       Ver Perfil
                     </button>
                   </Link>
                   <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                     💬
                   </button>
                 </div>
              </div>
            </div>

            {/* Card Ana Santos */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <div className="h-48 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                    <span className="text-purple-600 text-3xl font-bold">AS</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  Online
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Ana Santos</h3>
                <p className="text-purple-600 font-semibold mb-2">Designer de Interiores</p>
                <p className="text-gray-600 text-sm mb-4">Transformo ambientes com criatividade e funcionalidade. Especialista em design moderno.</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="flex text-yellow-400 mr-2">
                      <span>★★★★★</span>
                    </div>
                    <span className="text-gray-600 text-sm">(4.8)</span>
                  </div>
                  <span className="text-green-600 font-bold">R$ 75/h</span>
                </div>
                
                <div className="flex gap-2 mb-4">
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">Design</span>
                  <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded-full text-xs">Interiores</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">Moderno</span>
                </div>
                
                <div className="flex gap-2">
                   <Link href="/profissional" className="flex-1">
                     <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors font-semibold">
                       Ver Perfil
                     </button>
                   </Link>
                   <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                     💬
                   </button>
                 </div>
              </div>
            </div>

            {/* Card João Oliveira */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <div className="h-48 bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                    <span className="text-orange-600 text-3xl font-bold">JO</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  Online
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">João Oliveira</h3>
                <p className="text-orange-600 font-semibold mb-2">Desenvolvedor Web</p>
                <p className="text-gray-600 text-sm mb-4">Criação de sites modernos e responsivos. Especialista em React e Node.js.</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="flex text-yellow-400 mr-2">
                      <span>★★★★★</span>
                    </div>
                    <span className="text-gray-600 text-sm">(5.0)</span>
                  </div>
                  <span className="text-green-600 font-bold">R$ 85/h</span>
                </div>
                
                <div className="flex gap-2 mb-4">
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs">React</span>
                  <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs">Node.js</span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">Web</span>
                </div>
                
                <div className="flex gap-2">
                   <Link href="/profissional" className="flex-1">
                     <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors font-semibold">
                       Ver Perfil
                     </button>
                   </Link>
                   <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                     💬
                   </button>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors">
              Ver todos os profissionais
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Pronto para encontrar seu profissional?</h2>
          <p className="text-xl mb-8 opacity-90">
            Cadastre-se agora e receba orçamentos gratuitos de profissionais qualificados
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Começar Agora
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Sou Profissional
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
