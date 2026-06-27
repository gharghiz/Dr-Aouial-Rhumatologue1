import { Phone, MapPin, Clock, Camera, ArrowRight, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary-600 font-semibold text-sm tracking-wider uppercase mb-4">
            Contact
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
            Prenez{' '}
            <span className="text-primary-600">Rendez-vous</span>{' '}
            Dès Maintenant
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            N'hésitez pas à nous contacter pour toute question ou pour planifier 
            votre consultation. Nous sommes à votre écoute.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Phone Card */}
            <a
              href="tel:0524202983"
              className="group flex items-start gap-5 bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary-200 transition-all duration-300 hover:shadow-xl hover:shadow-primary-50"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-navy-900 mb-1">Téléphone</h3>
                <p className="text-primary-600 font-bold text-lg group-hover:text-primary-700 transition-colors">05 24 20 29 83</p>
                <p className="text-gray-500 text-sm mt-1">لحجز الموعد المرجو الإتصال بالرقم</p>
              </div>
            </a>

            {/* Address Card */}
            <div className="flex items-start gap-5 bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary-200 transition-all duration-300 hover:shadow-xl hover:shadow-primary-50">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-navy-900 mb-1">Adresse</h3>
                <p className="text-gray-700">Cabinet Dr Aouial Mohsine</p>
                <p className="text-gray-500 text-sm">MHAMID, Marrakech 40160</p>
              </div>
            </div>

            {/* Hours Card */}
            <div className="flex items-start gap-5 bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary-200 transition-all duration-300 hover:shadow-xl hover:shadow-primary-50">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-navy-900 mb-2">Horaires de Consultation</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between gap-6">
                    <span className="text-gray-600">Lundi - Vendredi</span>
                    <span className="text-gray-800 font-medium">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between gap-6">
                    <span className="text-gray-600">Samedi</span>
                    <span className="text-gray-800 font-medium">09:00 - 13:00</span>
                  </div>
                  <div className="flex justify-between gap-6">
                    <span className="text-gray-600">Dimanche</span>
                    <span className="text-red-500 font-medium">Fermé</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Card */}
            <a
              href="https://www.instagram.com/docteur_aouial_mohsine"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-5 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100 hover:border-purple-200 transition-all duration-300 hover:shadow-xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center flex-shrink-0">
                <Camera className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-navy-900 mb-1">Instagram</h3>
                <p className="text-purple-600 font-medium">@docteur_aouial_mohsine</p>
                <p className="text-gray-500 text-sm mt-1">4 762 abonnés · 187 publications</p>
              </div>
            </a>
          </div>

          {/* Appointment Form / CTA */}
          <div className="lg:col-span-3">
            <div className="bg-gradient-to-br from-primary-700 to-primary-900 rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden">
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <MessageCircle className="w-8 h-8 text-primary-300" />
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold">
                    Réservez Votre Consultation
                  </h3>
                </div>
                <p className="text-primary-100/80 mb-8 text-lg">
                  Pour prendre rendez-vous, veuillez nous contacter directement par téléphone. 
                  Notre équipe se fera un plaisir de vous accommoder.
                </p>

                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center animate-pulse-gentle">
                      <Phone className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className="text-primary-200 text-sm mb-1">Appelez maintenant</p>
                      <a href="tel:0524202983" className="text-3xl sm:text-4xl font-bold text-white hover:text-primary-200 transition-colors">
                        05 24 20 29 83
                      </a>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <p className="text-primary-200 text-xs uppercase tracking-wider mb-1">Centre</p>
                    <p className="font-semibold">Centre de Rhumatologie Mhamid</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <p className="text-primary-200 text-xs uppercase tracking-wider mb-1">Spécialité</p>
                    <p className="font-semibold">Rhumatologie</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <p className="text-primary-200 text-xs uppercase tracking-wider mb-1">Ville</p>
                    <p className="font-semibold">Marrakech, Maroc</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <p className="text-primary-200 text-xs uppercase tracking-wider mb-1">Code Postal</p>
                    <p className="font-semibold">40160</p>
                  </div>
                </div>

                <a
                  href="tel:0524202983"
                  className="group inline-flex items-center justify-center gap-3 w-full bg-white hover:bg-primary-50 text-primary-800 px-8 py-4 rounded-xl text-lg font-bold transition-all duration-300 hover:shadow-2xl"
                >
                  <Phone className="w-5 h-5" />
                  Appeler pour Prendre Rendez-vous
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>

                <p className="text-center text-primary-200/60 text-sm mt-4">
                  مركز المحاميد لأمراض الروماتيزم
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
