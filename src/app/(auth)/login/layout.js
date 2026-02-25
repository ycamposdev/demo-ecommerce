// src/app/(auth)/layout.js
export default function AuthLayout({ children }) {
  return (
    // Quitamos el "items-center" si lo tenías, para que el hijo (tu login)
    // decida su propio ancho.
    <div className="min-h-screen w-full bg-white flex flex-col">{children}</div>
  );
}
