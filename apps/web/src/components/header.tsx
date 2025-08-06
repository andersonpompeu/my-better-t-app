"use client";
import Link from "next/link";

import { ModeToggle } from "./mode-toggle";
import UserMenu from "./user-menu";

export default function Header() {
  const links = [
    { to: "/", label: "Início" },
    { to: "/servicos", label: "Serviços" },
    { to: "/profissionais", label: "Profissionais" },
    { to: "/como-funciona", label: "Como Funciona" },
    { to: "/contato", label: "Contato" },
  ];

  return (
    <div className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex flex-row items-center justify-between py-4">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-xl font-bold text-gray-800">ServiçosAI</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            {links.map(({ to, label }) => {
              return (
                <Link 
                  key={to} 
                  href={to}
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          
          <div className="flex items-center gap-4">
            <button className="hidden md:block text-blue-600 font-semibold hover:text-blue-700 transition-colors">
              Entrar
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Cadastrar
            </button>
            <div className="flex items-center gap-2">
              <ModeToggle />
              <UserMenu />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
