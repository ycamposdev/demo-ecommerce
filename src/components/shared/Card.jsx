import React from "react";

/**
 * Componente StyleSelector inspirado en la sección de Versek.
 * Representa una cuadrícula de categorías con imágenes grandes y bordes redondeados.
 */
export default function Card() {
  // Datos de ejemplo basados en la imagen proporcionada
  const categories = [
    {
      id: 1,
      title: "Anime",
      image:
        "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?q=80&w=500&auto=format&fit=crop",
      alt: "Estilo Anime - Jujutsu Kaisen",
    },
    {
      id: 2,
      title: "Música",
      image:
        "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=500&auto=format&fit=crop",
      alt: "Estilo Artista Música",
    },
    {
      id: 3,
      title: "Series",
      image:
        "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=500&auto=format&fit=crop",
      alt: "Estilo Películas y Series",
    },
    {
      id: 4,
      title: "Cyberpunk",
      image:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop",
      alt: "Estilo Samurai Cyberpunk",
    },
    {
      id: 5,
      title: "San Valentín",
      image:
        "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=500&auto=format&fit=crop",
      label: "SAN VALENTIN",
      alt: "Especial San Valentín",
    },
  ];

  return (
    <section className="w-full mx-auto px-4 py-12">
      {/* Título de la sección */}
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-black">
          Tu estilo cambia cada día. ¿Cuál eliges hoy?
        </h2>
      </div>

      {/* Contenedor de Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="group relative cursor-pointer overflow-hidden rounded-[20px] aspect-[4/5] bg-gray-200 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
          >
            {/* Imagen de fondo */}
            <img
              src={category.image}
              alt={category.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay sutil para legibilidad si hay texto encima */}
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Etiqueta especial (como la de San Valentín) */}
            {category.label && (
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <span className="text-white font-black text-xl md:text-2xl lg:text-3xl text-center leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] uppercase italic tracking-tighter">
                  {category.label}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// export default function App() {
//   return (
//     <div className="min-h-screen bg-white">
//       {/* Aquí iría tu Navbar importado */}
//       <div className="pt-10">
//         <StyleSelector />
//       </div>
//     </div>
//   );
// }
