"use client";
import React, { useState, useEffect } from "react";
import {
  Search,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Heart,
  Flame,
} from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Efecto para el sombreado al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Tienda", hasDropdown: true },
    { name: "Animes", hasDropdown: true },
    { name: "Música", hasDropdown: true },
    { name: "Pelis-series", hasDropdown: true },
    { name: "Juegos", hasDropdown: true },
    { name: "Gym rat", hasDropdown: true },
    { name: "Extras 💌", hasDropdown: true },
    { name: "Promos 🔥", hasDropdown: false },
    { name: "Ayuda", hasDropdown: true },
  ];

  return (
    <>
      {/* --- NAVBAR PRINCIPAL --- */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white border-b border-gray-100 ${isScrolled ? "shadow-md" : ""}`}
      >
        <div className="max-w-[1400px] mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo y Botón Mobile */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Menu size={24} />
            </button>

            <div className="flex items-center cursor-pointer">
              <Link href={"/page"}>
                <span className="text-3xl font-black tracking-tighter italic uppercase italic leading-none">
                  VER<span className="text-black">SEK</span>
                </span>
              </Link>
            </div>
          </div>

          {/* Enlaces Desktop */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href="#"
                className="group flex items-center gap-1 text-[14px] font-bold uppercase tracking-wide text-black hover:opacity-70 transition-opacity"
              >
                {link.name}
                {link.hasDropdown && (
                  <ChevronDown size={14} className="mt-0.5" />
                )}
              </a>
            ))}
          </div>

          {/* Acciones (Iconos derecha) */}
          <div className="flex items-center">
            <div className="flex items-center border-r border-gray-200 pr-4 mr-4 space-x-1 lg:space-x-4">
              <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                <Search size={22} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex items-center space-x-1 lg:space-x-4">
              <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                <Link href={"/login"}>
                  <User size={22} strokeWidth={1.5} />
                </Link>
              </button>
              <button className="p-2 hover:bg-gray-50 rounded-full transition-colors relative">
                <Link href={"/cart"}>
                  <ShoppingBag size={22} strokeWidth={1.5} />
                </Link>
                <span className="absolute top-1 right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- SIDEBAR MOBILE (Mismo estilo) --- */}
      <div
        className={`fixed inset-0 z-[60] transition-visibility duration-300 ${isSidebarOpen ? "visible" : "invisible"}`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setIsSidebarOpen(false)}
        />

        {/* Panel del Sidebar */}
        <div
          className={`absolute top-0 left-0 h-full w-[300px] bg-white shadow-2xl transition-transform duration-300 ease-in-out transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex flex-col h-full">
            {/* Header del Sidebar */}
            <div className="flex items-center justify-between p-6 border-b">
              <span className="text-2xl font-black uppercase tracking-tighter">
                Demo
              </span>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Lista de Navegación */}
            <div className="flex-1 overflow-y-auto py-4">
              {navLinks.map((link, index) => (
                <div
                  key={index}
                  className="border-b border-gray-50 last:border-0"
                >
                  <button className="w-full px-6 py-4 flex items-center justify-between text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-50">
                    {link.name}
                    {link.hasDropdown && <ChevronDown size={16} />}
                  </button>
                </div>
              ))}
            </div>

            {/* Footer del Sidebar */}
            <div className="p-6 bg-gray-50 space-y-4">
              <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-tighter cursor-pointer">
                <User size={18} />
                <span>Mi Cuenta</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-tighter cursor-pointer">
                <ShoppingBag size={18} />
                <span>Carrito (0)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Espaciador para que el contenido no quede debajo del navbar fixed */}
      <div className="h-20" />
    </>
  );
}
