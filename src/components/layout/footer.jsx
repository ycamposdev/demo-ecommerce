import React from "react";
import {
  Facebook,
  Instagram,
  Phone,
  MapPin,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

/**
 * Componente Footer
 * Replicado fielmente según la imagen de referencia.
 */
const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 px-6 relative font-sans">
      <div className="max-w-[1400px] mx-auto">
        {/* Fila Superior: Logo, Enlaces y Suscripción */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Columna 1: Logo y Redes Sociales */}
          <div>
            <div className="mb-8">
              <img
                src="https://versek.pe/cdn/shop/files/LOGO_PNG_VER_BLANCO_200x.png?v=1693433649"
                alt="Versek Logo"
                className="h-12 w-auto object-contain brightness-200"
              />
            </div>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 border border-white/40 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-white/40 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Columna 2: Shonen y Shoujo */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-bold text-sm mb-6 uppercase tracking-wider">
                SHONEN
              </h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Berserk
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Jujutsu-kaisen
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    One Piece
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Evangelion
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Naruto
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Dragon Ball
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-6 uppercase tracking-wider">
                SHOUJO
              </h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Nana
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Studio Ghibli
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Haikyuu
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Columna 3: Pop/Rap y Rock */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-bold text-sm mb-6 uppercase tracking-wider">
                POP/RAP
              </h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Taylor Swift
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Kanye West
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Lana del rey
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    The Weeknd
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Kendrick Lamar
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-6 uppercase tracking-wider">
                ROCK
              </h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Taylor Swift
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Kanye West
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Lana del rey
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    The Weeknd
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Kendrick Lamar
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Columna 4: Suscripción */}
          <div>
            <h4 className="font-bold text-sm mb-6 uppercase tracking-wider">
              Suscríbete ahora
            </h4>
            <div className="relative flex items-center border-b border-white/30 pb-2">
              <input
                type="email"
                placeholder="example@email.com"
                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-600 focus:ring-0"
              />
              <button className="bg-[#FFD700] text-black rounded-full p-2 ml-2 hover:scale-110 transition-transform">
                <ArrowRight size={16} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>

        {/* Fila Media: Easy Access y Contacto */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12 border-t border-white/10 pt-12">
          {/* Easy Access */}
          <div>
            <h4 className="font-bold text-sm mb-6 uppercase tracking-wider">
              EASY ACCESS
            </h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Polos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Acid wash
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Hoodies
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Poleras
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Compresores
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Descuentazos 🔥
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Libro de reclamaciones
                </a>
              </li>
            </ul>
          </div>

          {/* Contáctanos */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-sm mb-6 uppercase tracking-wider">
              Contáctanos cuando quieras
            </h4>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-gray-400">
                <Phone size={18} className="text-white" />
                <span className="text-sm">+51 928 099 948</span>
              </div>
              <div className="flex items-start gap-4 text-gray-400">
                <MapPin size={18} className="text-white mt-1 shrink-0" />
                <span className="text-sm leading-relaxed max-w-sm">
                  Taller (no tienda): Av. Los Heroes 273, SJM, Referencia Ex
                  Senati (a unas cuadras de la estación de metro atocongo)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Barra Inferior Legal */}
        {/* <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap justify-center gap-6 text-[10px] text-gray-500 uppercase font-bold tracking-widest ">
            <a href="#" className="hover:text-white transition-colors ">
              Política de privacidad
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Política de cambios, garantías y devoluciones
            </a>
          </div>
          <div className="text-[10px] text-gray-500 font-bold tracking-widest uppercase">
            © 2024 VERSEK CORP
          </div>
        </div> */}
        {/* Barra Inferior Legal */}
        {/* Barra Inferior Legal */}
        <div className="border-t border-white/5 pt-8 flex flex-col items-center gap-6">
          {/* Contenedor de Políticas en UNA SOLA LÍNEA y CENTRADO */}
          <div className="flex flex-row flex-wrap justify-center gap-x-8 gap-y-2 text-[10px] text-gray-500 uppercase font-bold tracking-widest text-center">
            <a
              href="#"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Política de privacidad
            </a>
            {/* El punto separador visual opcional */}
            <span className="hidden md:inline text-gray-700">•</span>
            <a
              href="#"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Política de cambios, garantías y devoluciones
            </a>
            <span> © 2026 Desarrollado por Polarys S.A.C</span>
          </div>

          {/* Copyright debajo o a un lado, también centrado para mantener el equilibrio */}
        </div>
      </div>

      {/* Botón Flotante de WhatsApp */}
      <a
        href="https://wa.me/51928099948"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#00D95F] text-white px-4 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform z-50"
      >
        <MessageCircle size={20} fill="white" strokeWidth={0} />
        <span className="text-[13px]">¡Hola, Demo!</span>
      </a>
    </footer>
  );
};

export default Footer;
