import { Phone, ChevronDown, MapPin, Star, Users, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-primary-900 to-primary-800" />
      
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary-600/10 blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent-400/10 blur-3xl translate-y-1/2 -translate-x-1/3" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary-500/5 blur-3xl" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-primary-200 px-4 py-2 rounded-full text-sm font-medium border border-white/10">
                <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
                Centre de Rhumatologie Mhamid — Marrakech
              </span>
            </div>

            <h2 className="animate-fade-in-up opacity-0 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight" style={{ animationDelay: '0.4s' }}>
              Votre Santé{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-primary-400">
                Ostéo-Articulaire
              </span>{' '}
              entre des Mains Expertes
            </h2>

            <p className="animate-fade-in-up opacity-0 text-lg text-primary-100/80 max-w-lg leading-relaxed" style={{ animationDelay: '0.6s' }}>
              Le Dr Aouial Mohsine, médecin spécialiste en rhumatologie, vous accueille au Centre de Rhumatologie Mhamid pour un diagnostic précis et un traitement personnalisé.
            </p>

            <div className="animate-fade-in-up opacity-0 flex flex-col sm:flex-row gap-4" style={{ animationDelay: '0.8s' }}>
              <a
                href="tel:0524202983"
                className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-400 text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/30 hover:-translate-y-1 group"
              >
                <Phone className="w-5 h-5 group-hover:animate-pulse" />
                Prendre Rendez-vous
                <span className="text-primary-200 text-sm">05 24 20 29 83</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 border border-white/20"
              >
                Nos Services
              </a>
            </div>

            {/* Stats */}
            <div className="animate-fade-in-up opacity-0 grid grid-cols-3 gap-6 pt-8 border-t border-white/10" style={{ animationDelay: '1s' }}>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary-400" />
                  <span className="text-2xl font-bold text-white">+5000</span>
                </div>
                <p className="text-sm text-primary-200/70">Patients Soignés</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary-400" />
                  <span className="text-2xl font-bold text-white">+15</span>
                </div>
                <p className="text-sm text-primary-200/70">Ans d'Expérience</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-accent-400" />
                  <span className="text-2xl font-bold text-white">4.9</span>
                </div>
                <p className="text-sm text-primary-200/70">Note Moyenne</p>
              </div>
            </div>
          </div>

          {/* Right Content - Doctor Card */}
          <div className="hidden lg:flex justify-center animate-fade-in opacity-0" style={{ animationDelay: '0.6s' }}>
            <div className="relative">
              {/* Glow behind card */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/20 to-accent-400/20 rounded-3xl blur-2xl" />
              
              <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 p-8 max-w-sm">
                {/* Doctor avatar placeholder */}
                <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center shadow-2xl">
                  <span className="text-6xl font-heading font-bold text-white">AM</span>
                </div>
                
                <div className="text-center space-y-3">
                  <h3 className="font-heading text-2xl font-bold text-white">Dr Aouial Mohsine</h3>
                  <p className="text-primary-300 font-medium">Médecin Spécialiste en Rhumatologie</p>
                  <p className="text-primary-200/70 text-sm">طبيب إختصاصي في أمراض العظام و المفاصل</p>
                  
                  <div className="pt-4 space-y-2">
                    <div className="flex items-center justify-center gap-2 text-primary-200/80 text-sm">
                      <MapPin className="w-4 h-4 text-primary-400" />
                      Mhamid, Marrakech 40160
                    </div>
                    <div className="flex items-center justify-center gap-2 text-primary-200/80 text-sm">
                      <Phone className="w-4 h-4 text-primary-400" />
                      05 24 20 29 83
                    </div>
                  </div>
                </div>

                {/* Social proof */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center gap-4">
                  <div className="text-center">
                    <p className="text-white font-bold">4 762</p>
                    <p className="text-primary-200/60 text-xs">Abonnés</p>
                  </div>
                  <div className="w-px h-8 bg-white/20" />
                  <div className="text-center">
                    <p className="text-white font-bold">187</p>
                    <p className="text-primary-200/60 text-xs">Publications</p>
                  </div>
                  <div className="w-px h-8 bg-white/20" />
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="w-3.5 h-3.5 fill-accent-400 text-accent-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-white/50" />
      </div>
    </section>
  );
}
