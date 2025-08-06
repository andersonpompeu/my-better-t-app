"use client"
import { useRouter } from "next/navigation";
import { ArrowLeft, Star, MapPin, Clock, Shield, Award, MessageCircle, Phone, Mail } from "lucide-react";

export default function ProfissionalPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header com botão voltar */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <button 
            onClick={() => router.back()}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </button>
        </div>
      </div>

      {/* Perfil Principal */}
      <div className="bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Foto e Info Básica */}
            <div className="flex flex-col items-center md:items-start">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" 
                  alt="Carlos Silva" 
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
                />
                <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              
              <div className="text-center md:text-left mt-4">
                <h1 className="text-3xl font-bold text-gray-900">Carlos Silva</h1>
                <p className="text-xl text-blue-600 font-semibold">Eletricista Profissional</p>
                <div className="flex items-center justify-center md:justify-start mt-2">
                  <div className="flex items-center">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600">(4.9 • 127 avaliações)</span>
                </div>
                <div className="flex items-center justify-center md:justify-start mt-2 text-gray-600">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>São Paulo, SP</span>
                </div>
              </div>
            </div>

            {/* Informações de Contato */}
            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <button className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Contratar
                </button>
                <button className="bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Chat
                </button>
                <button className="bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors font-semibold flex items-center justify-center">
                  <Phone className="w-5 h-5 mr-2" />
                  Videochamada
                </button>
              </div>

              {/* Estatísticas */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">150+</div>
                  <div className="text-sm text-gray-600">Projetos</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">8</div>
                  <div className="text-sm text-gray-600">Anos</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">98%</div>
                  <div className="text-sm text-gray-600">Satisfação</div>
                </div>
              </div>

              {/* Preço */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600">A partir de</div>
                <div className="text-2xl font-bold text-blue-600">R$ 80/hora</div>
                <div className="text-sm text-gray-600">Orçamento gratuito</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sobre */}
      <div className="bg-white mt-6">
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Sobre</h2>
          <p className="text-gray-700 leading-relaxed">
            Eletricista profissional com mais de 8 anos de experiência em instalações residenciais e comerciais. 
            Especializado em sistemas elétricos modernos, automação residencial e energia solar. 
            Formado em Engenharia Elétrica e certificado pelo CREA-SP. 
            Atendo com pontualidade, qualidade e garantia em todos os serviços.
          </p>
        </div>
      </div>

      {/* Portfólio */}
      <div className="bg-white mt-6">
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Portfólio</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Instalação Residencial", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&h=200&fit=crop" },
              { title: "Painel Solar", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=300&h=200&fit=crop" },
              { title: "Automação Residencial", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop" }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Avaliações */}
      <div className="bg-white mt-6">
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Avaliações</h2>
          <div className="space-y-6">
            {[
              { name: "Maria Santos", rating: 5, comment: "Excelente profissional! Muito pontual e trabalho de qualidade.", date: "Há 2 semanas" },
              { name: "João Oliveira", rating: 5, comment: "Resolveu meu problema elétrico rapidamente. Recomendo!", date: "Há 1 mês" },
              { name: "Ana Costa", rating: 4, comment: "Bom atendimento e preço justo. Voltarei a contratar.", date: "Há 2 meses" }
            ].map((review, index) => (
              <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.name}</h4>
                    <div className="flex items-center mt-1">
                      {[1,2,3,4,5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-4 h-4 ${
                            star <= review.rating 
                              ? 'fill-yellow-400 text-yellow-400' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{review.date}</span>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificações */}
      <div className="bg-white mt-6">
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Certificações</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "CREA-SP Certificado", org: "Conselho Regional de Engenharia" },
              { title: "NR-10 Segurança", org: "Ministério do Trabalho" },
              { title: "Energia Solar", org: "Instituto Solar" },
              { title: "Automação Residencial", org: "Schneider Electric" }
            ].map((cert, index) => (
              <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                <Award className="w-8 h-8 text-blue-600 mr-3" />
                <div>
                  <h4 className="font-semibold text-gray-900">{cert.title}</h4>
                  <p className="text-sm text-gray-600">{cert.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Disponibilidade */}
      <div className="bg-white mt-6">
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Disponibilidade</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Horários de Trabalho</h3>
              <div className="space-y-2">
                {[
                  { day: "Segunda - Sexta", hours: "08:00 - 18:00" },
                  { day: "Sábado", hours: "08:00 - 14:00" },
                  { day: "Domingo", hours: "Emergências" }
                ].map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-700">{schedule.day}</span>
                    <span className="text-gray-900 font-medium">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Tempo de Resposta</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-gray-700">Resposta em até 2 horas</span>
                </div>
                <div className="flex items-center">
                  <MessageCircle className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-gray-700">Chat disponível 24/7</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-purple-600 mr-2" />
                  <span className="text-gray-700">Emergências: (11) 99999-9999</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-blue-600 mt-6">
        <div className="container mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Pronto para contratar?</h2>
          <p className="text-blue-100 mb-6">Entre em contato agora e receba um orçamento gratuito</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              Solicitar Orçamento
            </button>
            <button className="bg-blue-700 text-white py-3 px-8 rounded-lg hover:bg-blue-800 transition-colors font-semibold border border-blue-500">
              Enviar Mensagem
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}