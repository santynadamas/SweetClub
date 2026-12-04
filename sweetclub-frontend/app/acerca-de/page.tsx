
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  CakeSlice,
  Sparkles,
  Leaf,
} from "lucide-react";

const valores = [
  {
    icono: Heart,
    titulo: "Hecho con cariño",
    descripcion:
      "Cada preparación nace de la dedicación y el cuidado por los pequeños detalles.",
  },
  {
    icono: CakeSlice,
    titulo: "Calidad artesanal",
    descripcion:
      "Elaboramos nuestros postres buscando siempre el equilibrio entre sabor, textura y presentación.",
  },
  {
    icono: Leaf,
    titulo: "Ingredientes seleccionados",
    descripcion:
      "Elegimos cuidadosamente nuestros ingredientes para ofrecer una experiencia deliciosa.",
  },
  {
    icono: Sparkles,
    titulo: "Momentos especiales",
    descripcion:
      "Creemos que un buen postre puede convertir cualquier momento en un recuerdo especial.",
  },
];

export default function AcercaDePage() {
  return (
    <main className="min-h-screen bg-[#F8F4E3] text-[#493329] dark:bg-[#211915] dark:text-[#F8F4E3]">
      {/* PRESENTACIÓN */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32">
        <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#E8D6BE]/40 blur-3xl dark:bg-[#A47755]/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full bg-[#E8D6BE]/40 blur-3xl dark:bg-[#A47755]/10" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#A47755]">
            Nuestra historia
          </span>

          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Pequeños placeres,
            <span className="mt-2 block font-medium italic text-[#A47755]">
              grandes momentos.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#806B5B] dark:text-[#C6B5A5] sm:text-lg">
            En SweetClub creemos que los mejores momentos también se
            disfrutan con algo dulce. Creamos postres artesanales para
            compartir, celebrar y disfrutar cada instante.
          </p>

          <Link
            href="/shop"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#633C27] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#493329] dark:bg-[#A47755] dark:hover:bg-[#B68A68]"
          >
            Descubrir nuestros postres
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* NUESTRA HISTORIA */}
      <section className="border-y border-[#E6DCCB] bg-[#FFF8F0] px-6 py-20 dark:border-[#493329] dark:bg-[#30231D] sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#A47755]">
              Quiénes somos
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Más que postres,
              <span className="block font-medium italic text-[#A47755]">
                experiencias dulces.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-8 text-[#806B5B] dark:text-[#C6B5A5]">
              <p>
                SweetClub nace de una idea sencilla: hacer de algo tan
                cotidiano como disfrutar un postre una experiencia
                especial.
              </p>

              <p>
                Nos apasiona el mundo de la repostería y todo lo que
                representa: creatividad, dedicación y la alegría de
                compartir algo delicioso con quienes más queremos.
              </p>

              <p>
                Por eso buscamos ofrecer productos que no solo se
                disfruten por su sabor, sino también por el cuidado
                puesto en cada detalle.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="flex aspect-[4/5] flex-col items-center justify-center gap-4 overflow-hidden rounded-[2rem] bg-[#EDE0D0] p-8 text-center dark:bg-[#493329]">
              <CakeSlice
                size={64}
                strokeWidth={1}
                className="text-[#A47755]"
              />

              <span className="text-3xl font-extrabold tracking-tight text-[#493329] dark:text-[#F8F4E3]">
                SweetClub.
              </span>

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A47755]">
                Postres Artesanales
              </span>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[#E6DCCB] bg-[#FFF8F0] px-6 py-5 shadow-lg shadow-[#493329]/5 dark:border-[#594437] dark:bg-[#30231D] sm:block">
              <p className="font-serif text-2xl italic text-[#A47755]">
                Hecho con amor
              </p>

              <p className="mt-1 text-xs text-[#806B5B] dark:text-[#C6B5A5]">
                Disfrutado con alegría
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NUESTRA FILOSOFÍA */}
      <section className="px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#A47755]">
              Lo que nos representa
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              Nuestra filosofía
            </h2>

            <p className="mt-5 leading-8 text-[#806B5B] dark:text-[#C6B5A5]">
              Cada detalle importa. Estos son los principios que dan
              forma a todo lo que hacemos.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((valor) => {
              const Icono = valor.icono;

              return (
                <article
                  key={valor.titulo}
                  className="rounded-2xl border border-[#E6DCCB] bg-[#FFF8F0] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9AA8E] dark:border-[#493329] dark:bg-[#30231D] dark:hover:border-[#A47755]"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#F0E4D5] text-[#A47755] dark:bg-[#493329]">
                    <Icono size={23} strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">
                    {valor.titulo}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#806B5B] dark:text-[#C6B5A5]">
                    {valor.descripcion}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* INVITACIÓN A LA TIENDA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#633C27] px-7 py-16 text-center text-white dark:bg-[#493329] sm:px-16 sm:py-20">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#E5C3A2]">
            Un gusto conocerte
          </span>

          <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Tu próximo momento dulce empieza aquí.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#E8DCCE] sm:text-base">
            Explora nuestra selección de postres y encuentra tu
            próximo favorito.
          </p>

          <Link
            href="/shop"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#FFF8F0] px-8 py-4 text-sm font-bold text-[#633C27] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Explorar tienda
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
