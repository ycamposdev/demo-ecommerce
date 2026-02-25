"use client";

import React, { useState } from "react";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ChevronLeft,
} from "lucide-react";

export default function Cart() {
  // Datos de ejemplo para los productos en el carrito
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Polo Oversized Berserk "The Black Swordsman"',
      style: "Acid Wash / Gris Oscuro",
      size: "XL",
      price: 89.0,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=200&auto=format&fit=crop",
    },
    {
      id: 2,
      name: 'Hoodie Jujutsu Kaisen "Ryomen Sukuna"',
      style: "Negro Sólido",
      size: "L",
      price: 149.0,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=200&auto=format&fit=crop",
    },
  ]);

  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const shipping = 15.0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-white font-sans text-black pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Encabezado del Carrito */}
        <div className="flex items-center gap-2 mb-10 group cursor-pointer w-fit">
          <ChevronLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-sm font-black uppercase tracking-widest">
            Continuar comprando
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-12">
          Tu Carrito <span className="text-gray-300">({cartItems.length})</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Lista de Productos */}
          <div className="lg:col-span-2 space-y-8">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row gap-6 pb-8 border-b border-gray-100 relative"
                >
                  {/* Imagen del Producto */}
                  <div className="w-full sm:w-32 h-40 bg-gray-50 rounded-2xl overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover mix-blend-multiply"
                    />
                  </div>

                  {/* Detalles del Producto */}
                  <div className="flex flex-col justify-between flex-grow">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-black text-lg uppercase leading-tight max-w-[80%]">
                          {item.name}
                        </h3>
                        <p className="font-black text-lg">
                          S/ {item.price.toFixed(2)}
                        </p>
                      </div>
                      <p className="text-gray-500 text-sm mb-4">
                        {item.style} / Talla: {item.size}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-auto">
                      {/* Selector de Cantidad */}
                      <div className="flex items-center border border-gray-200 rounded-full px-4 py-2 gap-6">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="hover:opacity-50 transition-opacity"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-bold text-sm w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="hover:opacity-50 transition-opacity"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      {/* Botón Eliminar */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 size={20} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center">
                <ShoppingBag size={64} className="mx-auto text-gray-100 mb-6" />
                <p className="text-gray-400 font-bold uppercase tracking-widest">
                  Tu carrito está vacío
                </p>
              </div>
            )}
          </div>

          {/* Resumen del Pedido */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-[32px] p-8 sticky top-32">
              <h2 className="font-black text-xl uppercase tracking-tighter mb-8 italic">
                Resumen del pedido
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">Subtotal</span>
                  <span className="font-bold">S/ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">
                    Envío estimado
                  </span>
                  <span className="font-bold">S/ {shipping.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-gray-200 flex justify-between">
                  <span className="font-black uppercase text-lg">Total</span>
                  <span className="font-black text-xl">
                    S/ {total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Botón de Checkout */}
              <button className="w-full bg-black text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 group hover:bg-zinc-800 transition-all uppercase tracking-widest text-sm">
                Finalizar Compra
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>

              {/* Mensaje de Seguridad */}
              <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                Pago 100% seguro y garantizado
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
