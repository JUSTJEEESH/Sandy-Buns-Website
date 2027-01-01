import type { Metadata } from "next";
import Link from "next/link";
import { PinIcon, WhatsAppIcon } from "@/components/icons";
import { Dish, Porch } from "@/components/art";
import { homeLanguages, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = pageMetadata({
  title: "Sandy Buns: desayuno y panadería en West End, Roatán",
  description:
    "Rollos de canela recién horneados, desayunos grandes todo el día, hamburguesas y brisket ahumado en West End, Roatán. Horario, precios y pedidos por WhatsApp.",
  path: "/es",
  absolute: true,
  locale: "es_HN",
  languages: homeLanguages,
});

const days = siteConfig.hours.closedDays.includes(6) ? "lunes a viernes" : "lunes a sábado";

const platos = [
  { name: "Mother Clucker", price: "$14", text: "Nuestro plato más vendido: biscuit de cheddar y jalapeño con papas al ajo y queso, huevos revueltos, gravy de salchicha y pollo frito con miel picante." },
  { name: "Texas Benedict", price: "$15", text: "El mismo biscuit con papas, huevos y gravy, cubierto con brisket ahumado estilo Texas." },
  { name: "Breakfast Burrito", price: "$5", text: "Tocino, salchicha o vegetales, dos huevos, papas, pico de gallo y queso, con salsa de la casa." },
  { name: "Original Sandy Buns Burger", price: "$13", text: "Hamburguesa con queso, lechuga, tomate, pepinillos, cebolla y salsa especial en pan hecho en casa. Con papas fritas." },
  { name: "Brisket Nachos", price: "$15", text: "Totopos con queso blanco, brisket ahumado, pico de gallo, crema de chipotle, jalapeños y guacamole." },
];

const preguntas = [
  ["¿Dónde están?", "En la calle principal de West End, Roatán. Busque el porche azul con un rollo de canela gigante en el techo."],
  ["¿Cuál es el horario?", `De ${days}, de 8 a.m. a 3 p.m. Servimos desayuno todo el día.`],
  ["¿Cómo puedo pagar?", "Con tarjeta, lempiras, dólares, PayPal o transferencia bancaria."],
  ["¿Puedo pedir para llevar?", "Sí. Escríbanos por WhatsApp y tendremos su pedido listo cuando llegue."],
  ["¿Hay que reservar?", "No aceptamos reservaciones. Le recomendamos venir temprano."],
];

export default function SpanishHome() {
  return (
    <div lang="es">
      <header className="bg-sun py-12 md:py-16">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="max-w-[14ch] text-[clamp(2.75rem,6vw,5.25rem)]">Rollos de canela y desayunos grandes</h1>
            <p className="mt-6 max-w-[52ch] text-lg font-medium">
              Sandy Buns es una panadería y cafetería en West End, Roatán. Horneamos cada mañana y servimos desayuno y almuerzo de {days}, de 8 a.m. a 3 p.m.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ink"><PinIcon /> Cómo llegar</a>
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-line"><WhatsAppIcon /> Pedir por WhatsApp</a>
            </div>
          </div>
          <Dish art="bun" className="mx-auto max-h-[24rem] w-full" />
        </div>
      </header>
      <section className="wrap band">
        <h2 className="h-big">Los favoritos</h2>
        <ul className="mt-8 grid gap-x-14 border-t-2 border-ink md:grid-cols-2">
          {platos.map((p) => (
            <li key={p.name} className="border-b-2 border-ink/15 py-6">
              <h3 className="flex justify-between gap-4 text-2xl"><span lang="en">{p.name}</span><span>{p.price}</span></h3>
              <p className="mt-2">{p.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/menu" hrefLang="en" className="btn-ink mt-8">Ver el menú completo (en inglés)</Link>
      </section>
      <section className="bg-sea pb-32 pt-20 text-white">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="h-big">Antes de venir</h2>
            <dl className="mt-6">
              {preguntas.map(([q, a]) => (
                <div key={q} className="border-t-2 border-white/25 py-5">
                  <dt className="text-lg font-bold">{q}</dt>
                  <dd className="mt-1">{a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2">Teléfono: <a className="link" href={siteConfig.phoneHref}>{siteConfig.phone}</a></p>
          </div>
          <Porch className="w-full" />
        </div>
      </section>
    </div>
  );
}
