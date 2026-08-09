import Link from "next/link";

import { getAnimal } from "@/services/animal.service";


interface PageProps {
  params: Promise<{
    id: string;
  }>;
}


export default async function AnimalDetailPage({
  params,
}: PageProps) {

  const { id } = await params;

  const animal = await getAnimal(Number(id));


  return (
    <main
      className="
        min-h-screen
        bg-black
        text-white
        p-6
        md:p-10
      "
    >

      <div
        className="
          mx-auto
          max-w-4xl
        "
      >

        <Link
          href="/animals"
          className="
            text-red-400
            hover:text-red-300
          "
        >
          ← Retour aux animaux
        </Link>


        <section
          className="
            mt-8
            rounded-xl
            border
            border-red-900
            bg-zinc-900
            p-8
            shadow-lg
          "
        >

          <h1
            className="
              text-5xl
              font-bold
              text-red-500
            "
          >
            {animal.name}
          </h1>


          <span
            className="
              mt-4
              inline-block
              rounded-full
              border
              border-red-500
              px-4
              py-2
              text-red-400
            "
          >
            {animal.category}
          </span>


          <div className="mt-8">

            <h2
              className="
                text-2xl
                font-bold
              "
            >
              Description
            </h2>


            <p
              className="
                mt-3
                text-gray-300
                leading-relaxed
              "
            >
              {animal.description}
            </p>

          </div>


          <div
            className="
              mt-10
              grid
              gap-6
              md:grid-cols-2
            "
          >

            <div
              className="
                rounded-lg
                border
                border-zinc-700
                p-5
              "
            >

              <h3
                className="
                  font-bold
                  text-red-400
                "
              >
                Habitat
              </h3>

              <p className="mt-2 text-gray-400">
                Information à compléter
              </p>

            </div>



            <div
              className="
                rounded-lg
                border
                border-zinc-700
                p-5
              "
            >

              <h3
                className="
                  font-bold
                  text-red-400
                "
              >
                Particularités
              </h3>

              <p className="mt-2 text-gray-400">
                Information à compléter
              </p>

            </div>


          </div>


        </section>

      </div>


    </main>
  );
}