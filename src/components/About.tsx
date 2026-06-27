import { Shield, Heart, Clock, Stethoscope } from 'lucide-react';

export default function About() {
  const qualities = [
    {
      icon: Shield,
      title: 'Expertise Reconnue',
      description: 'Spécialiste qualifié avec plus de 15 ans d\'expérience dans le traitement des pathologies rhumatologiques.'
    },
    {
      icon: Heart,
      title: 'Approche Humaine',
      description: 'Chaque patient est unique. Nous offrons une écoute attentive et un accompagnement personnalisé.'
    },
    {
      icon: Clock,
      title: 'Disponibilité',
      description: 'Un suivi régulier et des consultations adaptées à votre emploi du temps pour votre confort.'
    },
    {
      icon: Stethoscope,
      title: 'Technologie Moderne',
      description: 'Équipements de pointe pour un diagnostic précis et des traitements à la pointe de la médecine.'
    }
  ];

  return (
    <section id="apropos" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-60" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary-600 font-semibold text-sm tracking-wider uppercase mb-4">
            À Propos
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
            Un Spécialiste Dédié à Votre{' '}
            <span className="text-primary-600">Bien-Être</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Le Dr Aouial Mohsine exerce au Centre de Rhumatologie Mhamid à Marrakech, 
            où il met son expertise au service de ses patients pour soulager la douleur 
            et améliorer la qualité de vie.
          </p>
        </div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Image/Card */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-100 to-primary-50 rounded-3xl rotate-2" />
            <div className="relative bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-10 text-white">
              <div className="space-y-6">
                <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center">
                  <span className="text-3xl font-heading font-bold">AM</span>
                </div>
                <h3 className="font-heading text-3xl font-bold">Dr Aouial Mohsine</h3>
                <p className="text-primary-100 text-lg">
                  Médecin Spécialiste en Rhumatologie
                </p>
                <p className="text-primary-200/80 text-sm">
                  طبيب إختصاصي في أمراض العظام و المفاصل
                </p>
                <div className="pt-4 border-t border-white/20 space-y-3">
                  <div className="flex items-center gap-3 text-primary-100">
                    <div className="w-2 h-2 bg-primary-300 rounded-full" />
                    <span className="text-sm">Centre de Rhumatologie Mhamid</span>
                  </div>
                  <div className="flex items-center gap-3 text-primary-100">
                    <div className="w-2 h-2 bg-primary-300 rounded-full" />
                    <span className="text-sm">Marrakech, Maroc</span>
                  </div>
                  <div className="flex items-center gap-3 text-primary-100">
                    <div className="w-2 h-2 bg-primary-300 rounded-full" />
                    <span className="text-sm">+15 ans d'expérience</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Qualities */}
          <div className="grid sm:grid-cols-2 gap-6">
            {qualities.map((quality, index) => (
              <div
                key={index}
                className="group bg-gray-50 hover:bg-white rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-primary-100/50 hover:-translate-y-1 border border-transparent hover:border-primary-100"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center mb-4 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                  <quality.icon className="w-6 h-6" />
                </div>
                <h4 className="font-semibold text-navy-900 mb-2">{quality.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{quality.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
