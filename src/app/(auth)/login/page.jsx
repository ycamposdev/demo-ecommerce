import React from "react";

/**
 * Componente Login
 * Replicado fielmente según la imagen de referencia con añadidos:
 * - Opciones de logeo con Facebook y Google (Gmail).
 * - Mantiene el botón de "Shop" y el diseño original.
 */
export default function Login() {
  return (
    <div className="min-h-screen bg-[#f4f4f4] flex flex-col items-center justify-center p-4 font-sans">
      {/* Contenedor Principal */}
      <div className="bg-white w-full max-w-[440px] rounded-[24px] shadow-sm p-8 md:p-10">
        <div className="flex justify-center mb-8">
          <div className="h-8 w-24 bg-gray-50 flex items-center justify-center rounded italic font-black text-gray-200 tracking-tighter">
            DEMO
          </div>
        </div>

        {/* Título y Subtítulo */}
        <div className="mb-8 text-center">
          <h1 className="text-[28px] font-bold text-black leading-tight">
            Iniciar sesión
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Inicia sesión o crea una cuenta
          </p>
        </div>

        {/* Opciones de Redes Sociales */}
        <div className="space-y-3 mb-6">
          {/* Botón Google */}
          <button className="w-full border-[1.5px] border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-3 rounded-[12px] flex items-center justify-center gap-3 transition-all">
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span className="text-sm">Continuar con Google</span>
          </button>

          {/* Botón Facebook */}
          <button className="w-full bg-[#1877F2] hover:bg-[#166fe5] text-white font-semibold py-3 rounded-[12px] flex items-center justify-center gap-3 transition-all">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span className="text-sm">Continuar con Facebook</span>
          </button>
        </div>

        {/* Botón Continuar con Shop */}
        <button className="w-full bg-[#5a31f4] hover:bg-[#4a27d1] text-white font-semibold py-4 rounded-[14px] flex items-center justify-center gap-2 transition-colors mb-6">
          <span className="text-lg">Continuar con</span>
          <span className="text-xl font-bold tracking-tighter italic">
            shop
          </span>
        </button>

        {/* Divisor con círculo */}
        <div className="relative flex items-center justify-center mb-6">
          <div className="w-full border-t border-gray-200"></div>
          <div className="absolute bg-white px-2">
            <div className="w-1.5 h-1.5 border border-gray-400 rounded-full"></div>
          </div>
        </div>

        {/* Formulario */}
        <form className="space-y-4">
          <div className="relative">
            <input
              type="email"
              placeholder="Correo electrónico"
              className="w-full px-4 py-4 border-[1.5px] border-gray-900 rounded-[12px] text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
            />
            {/* Icono de llave simulado */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
              >
                <path d="M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
              </svg>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-black hover:bg-zinc-800 text-white font-bold py-4 rounded-[12px] transition-all"
          >
            Continuar
          </button>
        </form>
      </div>

      {/* Footer del Login */}
      <div className="mt-12 flex gap-4 text-xs text-gray-600 font-medium">
        <a href="#" className="hover:underline">
          Política de privacidad
        </a>
        <a href="#" className="hover:underline">
          Términos del servicio
        </a>
      </div>
    </div>
  );
}
