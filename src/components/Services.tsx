import { Bone, Activity, Syringe, Scan, Hand, Brain, HeartPulse, Pill } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Bone,
      title: 'Rhumatisme Articulaire',
      description: 'Diagnostic et traitement des pathologies articulaires inflammatoires et dégénératives incluant polyarthrite et arthrose.',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      icon: Activity,
      title: 'Douleurs Rachidiennes',
      description: 'Prise en charge des lombalgies, cervicalgies, hernies discales et autres affections de la colonne vertébrale.',
      color: 'from-primary-500 to-primary-600',
      bgColor: 'bg-primary-50',
      iconColor: 'text-primary-600',
    },
    {
      icon: Syringe,
      title: 'Infiltrations Articulaires',
      description: 'Injections de corticoïdes ou d\'acide hyaluronique pour soulager rapidement les douleurs articulaires persistantes.',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
    {
      icon: Scan,
      title: 'Échographie Ostéo-Articulaire',
      description: 'Examen d\'imagerie de pointe pour un diagnostic précis des lésions tendineuses, ligamentaires et articulaires.',
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-50',
      iconColor: 'text-cyan-600',
    },
    {
      icon: Hand,
      title: 'Pathologies Tendineuses',
      description: 'Traitement des tendinites, tendinopathies et syndrome du canal carpien avec approches conservatrices et innovantes.',
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      icon: Brain,
      title: 'Maladies Auto-Immunes',
      description: 'Suivi spécialisé des maladies systémiques comme le lupus, la sclérodermie et le syndrome de Gougerot-Sjögren.',
      color: 'from-rose-500 to-rose-600',
      bgColor: 'bg-rose-50',
      iconColor: 'text-rose-600',
    },
    {
      icon: HeartPulse,
      title: 'Ostéoporose',
      description: 'Dépistage, prévention et traitement de l\'ostéoporose pour prévenir les fractures et maintenir la solidité osseuse.',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
    },
    {
      icon: Pill,
      title: 'Traitement Médical',
      description: 'Prescription et suivi de traitements médicamenteux adaptés à chaque pathologie rhumatologique spécifique.',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50',
      iconColor: 'text-teal-600',
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary-100/40 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary-600 font-semibold text-sm tracking-wider uppercase mb-4">
            Nos Services
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
            Des Soins Spécialisés pour{' '}
            <span className="text-primary-600">Chaque Pathologie</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Nous offrons une gamme complète de services en rhumatologie pour répondre 
            à tous vos besoins de santé ostéo-articulaire.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200/80 hover:-translate-y-2 border border-gray-100 hover:border-transparent relative overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl ${service.bgColor} group-hover:bg-white/20 flex items-center justify-center mb-5 transition-all duration-300`}>
                  <service.icon className={`w-7 h-7 ${service.iconColor} group-hover:text-white transition-colors duration-300`} />
                </div>
                <h3 className="font-heading font-semibold text-lg text-navy-900 group-hover:text-white mb-3 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 group-hover:text-white/85 text-sm leading-relaxed transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="tel:0524202983"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-primary-600/20 hover:-translate-y-1"
          >
            Consultez nos spécialités
          </a>
        </div>
      </div>
    </section>
  );
}
