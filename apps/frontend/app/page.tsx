"use client";

// ============================================================
// Knowledge Atlas
// Home Page
// ============================================================

import Link from "next/link";
import { useEffect, useState } from "react";

import type { Animal } from "../types/animal";

import { getAnimals } from "../services/animal.service";

import {
  isAuthenticated,
  logoutUser,
} from "../services/auth.service";

// ============================================================
// Page
// ============================================================

export default function HomePage() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);

  // ==========================================================
  // Authentication
  // ==========================================================

  const authenticated = isAuthenticated();

  // ==========================================================
  // Load animals
  // ==========================================================

  useEffect(() => {
    async function loadAnimals() {
      try {
        setLoading(true);

        const data = await getAnimals();

        setAnimals(data);
      } catch (error) {
        console.error(
          "Erreur lors du chargement des animaux :",
          error,
        );

        setAnimals([]);
      } finally {
        setLoading(false);
      }
    }

    loadAnimals();
  }, []);

  // ==========================================================
  // Logout
  // ==========================================================

  function handleLogout() {
    logoutUser();

    window.location.reload();
  }

  // ==========================================================
  // Loading
  // ==========================================================

  if (loading) {
    return (
      <main className="min-h-screen bg-black p-8 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-gray-400">
            Chargement de Knowledge Atlas...
          </p>
        </div>
      </main>
    );
  }

  // ==========================================================
  // Render
  // ==========================================================

  return (
    <main className="min-h-screen bg-black text-white">

      {/* ==================================================== */}
      {/* Navigation */}
      {/* ==================================================== */}

      <nav className="border-b border-zinc-800">
        <div
          className="
            mx-auto
            flex
            max-w-7xl
            items-center
            justify-between
            px-6
            py-5
          "
        >
          <Link
            href="/"
            className="
              text-xl
              font-bold
              text-red-500
              transition
              hover:text-red-400
            "
          >
            Knowledge Atlas 🧠
          </Link>

          <div className="flex items-center gap-3">

            <Link
              href="/animals"
              className="
                rounded-lg
                px-4
                py-2
                text-sm
                font-medium
                text-gray-300
                transition
                hover:bg-zinc-800
                hover:text-white
              "
            >
              Animaux
            </Link>

            {authenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="
                  rounded-lg
                  bg-red-600
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-white
                  transition
                  hover:bg-red-500
                "
              >
                Se déconnecter
              </button>
            ) : (
              <Link
                href="/login"
                className="
                  rounded-lg
                  bg-red-600
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-white
                  transition
                  hover:bg-red-500
                "
              >
                Se connecter
              </Link>
            )}

          </div>
        </div>
      </nav>

      {/* ==================================================== */}
      {/* Hero */}
      {/* ==================================================== */}

      <section
        className="
          border-b
          border-zinc-800
          px-6
          py-24
        "
      >
        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p
              className="
                mb-4
                text-sm
                font-semibold
                uppercase
                tracking-widest
                text-red-500
              "
            >
              Knowledge Atlas
            </p>

            <h1
              className="
                text-5xl
                font-bold
                leading-tight
                md:text-7xl
              "
            >
              Explorez le monde
              <span className="text-red-500">
                {" "}du vivant.
              </span>
            </h1>

            <p
              className="
                mt-6
                max-w-2xl
                text-lg
                leading-relaxed
                text-gray-400
              "
            >
              Explorez le graphe de connaissances
              du monde vivant et découvrez les
              informations disponibles dans
              Knowledge Atlas.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                href="/animals"
                className="
                  rounded-lg
                  bg-red-600
                  px-6
                  py-3
                  font-semibold
                  text-white
                  transition
                  hover:bg-red-500
                "
              >
                Explorer les animaux
              </Link>

              {!authenticated && (
                <Link
                  href="/register"
                  className="
                    rounded-lg
                    border
                    border-zinc-700
                    px-6
                    py-3
                    font-semibold
                    text-gray-200
                    transition
                    hover:bg-zinc-900
                  "
                >
                  Créer un compte
                </Link>
              )}

            </div>

          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* Statistics */}
      {/* ==================================================== */}

      <section className="px-6 py-12">

        <div className="mx-auto max-w-7xl">

          <div
            className="
              grid
              gap-6
              md:grid-cols-3
            "
          >

            <div
              className="
                rounded-xl
                border
                border-zinc-800
                bg-zinc-950
                p-6
              "
            >
              <p className="text-sm text-gray-500">
                Animaux enregistrés
              </p>

              <p
                className="
                  mt-2
                  text-4xl
                  font-bold
                  text-red-500
                "
              >
                {animals.length}
              </p>
            </div>

            <div
              className="
                rounded-xl
                border
                border-zinc-800
                bg-zinc-950
                p-6
              "
            >
              <p className="text-sm text-gray-500">
                Domaine actuel
              </p>

              <p className="mt-2 text-2xl font-bold">
                Monde vivant
              </p>
            </div>

            <div
              className="
                rounded-xl
                border
                border-zinc-800
                bg-zinc-950
                p-6
              "
            >
              <p className="text-sm text-gray-500">
                Plateforme
              </p>

              <p className="mt-2 text-2xl font-bold">
                Knowledge Atlas
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* ==================================================== */}
      {/* Preview */}
      {/* ==================================================== */}

      <section className="px-6 pb-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-8">

            <h2 className="text-3xl font-bold">
              Animaux
            </h2>

            <p className="mt-2 text-gray-400">
              Découvrez un aperçu des connaissances
              actuellement disponibles.
            </p>

          </div>

          {animals.length === 0 ? (

            <div
              className="
                rounded-xl
                border
                border-zinc-800
                bg-zinc-950
                p-10
                text-center
              "
            >
              <p className="text-gray-400">
                Aucun animal n&apos;est actuellement
                enregistré.
              </p>
            </div>

          ) : (

            <div
              className="
                grid
                gap-4
                sm:grid-cols-2
                lg:grid-cols-3
              "
            >

              {animals.slice(0, 6).map((animal) => (

                <Link
                  key={animal.id}
                  href="/animals"
                  className="
                    rounded-xl
                    border
                    border-zinc-800
                    bg-zinc-950
                    p-6
                    transition
                    hover:border-red-900
                    hover:bg-zinc-900
                  "
                >

                  <h3
                    className="
                      text-xl
                      font-bold
                      text-white
                    "
                  >
                    {animal.name}
                  </h3>

                  <p
                    className="
                      mt-1
                      text-sm
                      font-medium
                      text-red-500
                    "
                  >
                    {animal.category}
                  </p>

                  <p
                    className="
                      mt-4
                      line-clamp-3
                      text-sm
                      leading-relaxed
                      text-gray-400
                    "
                  >
                    {animal.description}
                  </p>

                  {animal.habitat && (
                    <p
                      className="
                        mt-4
                        text-sm
                        text-gray-500
                      "
                    >
                      Habitat :{" "}
                      <span className="text-gray-300">
                        {animal.habitat}
                      </span>
                    </p>
                  )}

                </Link>

              ))}

            </div>

          )}

          {/* ================================================= */}
          {/* CTA */}
          {/* ================================================= */}

          {animals.length > 0 && (
            <div className="mt-8 text-center">

              <Link
                href="/animals"
                className="
                  inline-flex
                  rounded-lg
                  border
                  border-red-700
                  px-6
                  py-3
                  font-semibold
                  text-red-400
                  transition
                  hover:bg-red-600
                  hover:text-white
                "
              >
                Voir tous les animaux →
              </Link>

            </div>
          )}

        </div>

      </section>

      {/* ==================================================== */}
      {/* Footer */}
      {/* ==================================================== */}

      <footer
        className="
          border-t
          border-zinc-800
          px-6
          py-8
        "
      >
        <div
          className="
            mx-auto
            max-w-7xl
            text-center
            text-sm
            text-gray-500
          "
        >
          Knowledge Atlas — Exploration du monde
          vivant.
        </div>
      </footer>

    </main>
  );
}