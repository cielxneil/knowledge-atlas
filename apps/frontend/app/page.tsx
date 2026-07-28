import Link from "next/link";

export default function HomePage() {
  return (
    <main
      className="
        flex
        min-h-screen
        flex-col
        items-center
        justify-center
        gap-6
        bg-gray-100
        p-8
      "
    >
      <h1
        className="
          text-5xl
          font-bold
        "
      >
        Knowledge Atlas
      </h1>

      <p className="text-gray-600">
        Graph of Knowledge powered by AI
      </p>

      <Link
        href="/animals"
        className="
          rounded-lg
          bg-blue-600
          px-6
          py-3
          text-white
          transition
          hover:bg-blue-700
        "
      >
        Explorer les animaux
      </Link>
    </main>
  );
}