
"use client";

// ============================================================
// Knowledge Atlas
// Header Component
// ============================================================

import { useEffect, useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  isAuthenticated,
  logoutUser,
} from "@/services/auth.service";

// ============================================================
// Header Component
// ============================================================

export default function Header() {
  // Récupération de la route actuellement active
  const pathname = usePathname();

  // ----------------------------------------------------------
  // Authentication state
  // ----------------------------------------------------------
  // null  : état d'authentification encore inconnu
  // true  : utilisateur connecté
  // false : utilisateur non connecté
  //
  // Important :
  // On utilise null au départ pour garantir le même rendu
  // initial côté serveur et côté navigateur.
  // ----------------------------------------------------------

  const [authenticated, setAuthenticated] =
    useState<boolean | null>(null);

  // ----------------------------------------------------------
  // Check authentication
  // ----------------------------------------------------------
  // Cette vérification est exécutée uniquement dans le
  // navigateur, après le premier rendu.
  //
  // Cela évite les erreurs d'hydratation liées à localStorage.
  // ----------------------------------------------------------

  useEffect(() => {
    setAuthenticated(isAuthenticated());
  }, []);

  // ----------------------------------------------------------
  // Logout
  // ----------------------------------------------------------
  // Suppression du JWT et redirection vers la page de connexion.
  // ----------------------------------------------------------

  function handleLogout() {
    logoutUser();

    setAuthenticated(false);

    window.location.href = "/login";
  }

  // ----------------------------------------------------------
  // Navigation links
  // ----------------------------------------------------------

  const navLinks = [
    { label: "Accueil", href: "/" },
    { label: "Animaux", href: "/animals" },
    { label: "Entités", href: "/entities" },
    { label: "Relations", href: "/relations" },
    { label: "Graphe", href: "/graph" },
  ];

  // ==========================================================
  // Render
  // ==========================================================

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-black">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* ==================================================
            LOGO
        ================================================== */}

        <Link
          href="/"
          className="text-xl font-bold text-red-500 transition hover:text-red-400"
        >
          Knowledge Atlas 🧠
        </Link>

        {/* ==================================================
            NAVIGATION
        ================================================== */}

        <div className="hidden items-center gap-6 md:flex">

          {navLinks.map((link) => {
            // Détection de la page active
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  active
                    ? "text-red-500"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

        </div>

        {/* ==================================================
            AUTHENTICATION
        ================================================== */}

        <div className="flex items-center gap-3">

          {/* Utilisateur connecté */}

          {authenticated === true && (
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500"
            >
              Se déconnecter
            </button>
          )}

          {/* Utilisateur non connecté */}

          {authenticated === false && (
            <Link
              href="/login"
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500"
            >
              Se connecter
            </Link>
          )}

          {/* 
            Si authenticated === null, aucun bouton
            n'est affiché temporairement.
            Cela évite une différence entre SSR et client.
          */}

        </div>

      </nav>

    </header>
  );
}
