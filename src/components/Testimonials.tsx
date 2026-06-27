import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Fatima Z.',
      initials: 'FZ',
      rating: 5,
      text: 'Le Dr Aouial est un médecin exceptionnel. Il a su diagnostiquer ma polyarthrite rapidement et mettre en place un traitement efficace. Je recommande vivement ce centre !',
      treatment: 'Polyarthrite Rhumatoïde',
      color: 'bg-rose-500',
    },
    {
      name: 'Mohammed A.',
      initials: 'MA',
      rating: 5,
      text: 'Après des mois de douleurs au dos, le Dr Aouial m\'a enfin soulagé grâce à une infiltration bien ciblée. Son expertise et sa gentillesse sont remarquables.',
      treatment: 'Lombalgie Chronique',
      color: 'bg-blue-500',
    },
    {
      name: 'Amina K.',
      initials: 'AK',
      rating: 5,
      text: 'Un grand professionnel ! L\'écoute, la patience et l\'efficacité du traitement contre mon ostéoporose m\'ont redonné confiance. Merci infiniment.',
      treatment: 'Ostéoporose',
      color: 'bg-primary-500',
    },
    {
      name: 'Youssef B.',
      initials: 'YB',
      rating: 5,
      text: 'Je suis venu pour une tendinite persistante au coude. Grâce au Dr Aouial, j\'ai retrouvé ma mobilité en quelques séances. Excellent rhumatologue !',
      treatment: 'Tendinite',
      color: 'bg-purple-500',
    },
    {
      name: 'Khadija M.',
      initials: 'KM',
      rating: 5,
      text: 'Le centre est bien équipé et le personnel très accueillant. Le Dr Aouial prend le temps d\'expliquer chaque étape du traitement. Je suis très satisfaite.',
      treatment: 'Arthrose du Genou',
      color: 'bg-amber-500',
    },
    {
      name: 'Hassan R.',
      initials: 'HR',
      rating: 5,
      text: 'Mon père souffrait de douleurs cervicales depuis longtemps. Le Dr Aouial a trouvé la solution adaptée. Nous lui sommes très reconnaissants.',
      treatment: 'Cervicalgie',
      color: 'bg-cyan-500',
    },
  ];

  return (
    <section id="temoignages" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-50/50 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary-600 font-semibold text-sm tracking-wider uppercase mb-4">
            Témoignages
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
            Ce que Disent Nos{' '}
            <span className="text-primary-600">Patients</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            La satisfaction de nos patients est notre plus grande fierté. 
            Découvrez leurs témoignages authentiques.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-primary-200 transition-all duration-300 hover:shadow-xl hover:shadow-primary-50"
            >
              {/* Quote icon */}
              <Quote className="w-10 h-10 text-primary-100 mb-4" />

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent-400 text-accent-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 leading-relaxed mb-6 text-sm">
                "{testimonial.text}"
              </p>

              {/* Treatment badge */}
              <span className="inline-block bg-primary-50 text-primary-700 text-xs font-medium px-3 py-1 rounded-full mb-4">
                {testimonial.treatment}
              </span>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                <div className={`w-10 h-10 rounded-full ${testimonial.color} flex items-center justify-center`}>
                  <span className="text-white text-sm font-bold">{testimonial.initials}</span>
                </div>
                <div>
                  <p className="font-semibold text-navy-900 text-sm">{testimonial.name}</p>
                  <p className="text-gray-500 text-xs">Patient(e) vérifié(e)</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Average rating */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-primary-50 to-blue-50 px-8 py-4 rounded-2xl border border-primary-100">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-6 h-6 fill-accent-400 text-accent-400" />
              ))}
            </div>
            <div className="text-left">
              <p className="font-bold text-navy-900 text-lg">4.9 / 5</p>
              <p className="text-gray-600 text-sm">Note moyenne basée sur les avis patients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
