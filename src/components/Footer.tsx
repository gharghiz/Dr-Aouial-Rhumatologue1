import { Phone, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center">
                <span className="font-heading font-bold text-xl text-white">DR</span>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg">Dr Aouial Mohsine</h3>
                <p className="text-primary-300 text-sm">Rhumatologue</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md mb-6">
              Centre de Rhumatologie Mhamid — Votre centre de référence pour le diagnostic 
              et le traitement des pathologies rhumatologiques à Marrakech.
            </p>
            <p className="text-gray-500 text-sm">
              مركز المحاميد لأمراض الروماتيزم — طبيب إختصاصي في أمراض العظام و المفاصل
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-6">Liens Rapides</h4>
            <ul className="space-y-3">
              {[
                { label: 'Accueil', href: '#accueil' },
                { label: 'À Propos', href: '#apropos' },
                { label: 'Services', href: '#services' },
                { label: 'Témoignages', href: '#temoignages' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:0524202983" className="flex items-center gap-3 text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  05 24 20 29 83
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Cabinet Dr Aouial Mohsine<br />MHAMID, Marrakech 40160</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Centre de Rhumatologie Mhamid. Tous droits réservés.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Fait avec <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> à Marrakech
          </p>
        </div>
      </div>
    </footer>
  );
}
