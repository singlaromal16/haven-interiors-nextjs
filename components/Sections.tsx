
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";

const services = [
  {
    number: "01",
    title: "Residential Design",
    description:
      "Beautifully designed homes that reflect your personality and lifestyle.",
  },
  {
    number: "02",
    title: "Commercial Spaces",
    description:
      "Thoughtful workspaces and commercial interiors that inspire.",
  },
  {
    number: "03",
    title: "Space Planning",
    description:
      "Smart layouts that balance functionality, comfort and aesthetics.",
  },
];

const projects = [
  {
    name: "The Calm Residence",
    category: "Residential · Living Room",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85",
  },
  {
    name: "The Modern Retreat",
    category: "Residential · Interior",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85",
  },
  {
    name: "The Natural Home",
    category: "Residential · Living Space",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=85",
  },
];

export default function Sections() {
  return (
    <>
      {/* ABOUT */}
      <section id="about" className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a58b6c]">
              A little about us
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-stone-900 sm:text-5xl">
              Design that tells
              <span className="italic text-[#a58b6c]"> your story.</span>
            </h2>

            <p className="mt-6 leading-8 text-stone-500">
              At Haven, we believe every space should have a
              purpose and a personality. Our approach combines
              timeless design, natural materials and thoughtful
              details to create spaces that feel truly yours.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Personalized design approach",
                "Thoughtful material selection",
                "Timeless and functional spaces",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-stone-700">
                  <Check size={17} className="text-[#a58b6c]" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div
            className="min-h-[400px] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000&q=85')",
            }}
            role="img"
            aria-label="Warm minimalist interior with natural materials"
          />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#f5f2ed] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a58b6c]">
              What we do
            </p>
            <h2 className="mt-5 font-serif text-4xl text-stone-900 sm:text-5xl">
              Spaces designed around you.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="group border border-stone-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <p className="text-sm text-[#a58b6c]">
                  {service.number}
                </p>

                <h3 className="mt-10 font-serif text-2xl text-stone-900">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-stone-500">
                  {service.description}
                </p>

                <ArrowUpRight
                  className="mt-8 text-stone-500 transition group-hover:translate-x-1 group-hover:text-[#a58b6c]"
                  size={22}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a58b6c]">
                Selected projects
              </p>
              <h2 className="mt-5 font-serif text-4xl text-stone-900 sm:text-5xl">
                A glimpse of our work.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-stone-500">
              Every project is a new opportunity to create
              something meaningful and beautiful.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project.name} className="group">
                <div className="overflow-hidden">
                <Image
                    src={project.image}
                    alt={project.name}
                    width={900}
                    height={600}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[350px]"
                />
                  
                </div>

                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl text-stone-900">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-xs uppercase tracking-wider text-stone-500">
                      {project.category}
                    </p>
                  </div>
                  <ArrowUpRight size={20} className="text-[#a58b6c]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#292722] px-6 py-24 text-center text-white lg:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c6a987]">
            Let&apos;s create something beautiful
          </p>

          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-6xl">
            Your dream space
            <span className="block italic text-[#c6a987]">
              starts here.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-stone-300">
            Have a project in mind? Let&apos;s talk about how we
            can transform your space.
          </p>

          <a
            href="mailto:hello@haveninteriors.example"
            className="mt-9 inline-flex items-center gap-3 bg-white px-8 py-4 text-sm font-semibold text-stone-900 transition hover:bg-[#c6a987]"
          >
            Get in Touch
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#292722] px-6 pb-8 text-white lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center">
          <a href="#home" className="font-serif text-2xl">
            haven<span className="text-[#c6a987]">.</span>
          </a>

          <p className="text-xs text-stone-400">
            © 2026 Haven Interiors. All rights reserved.
          </p>

          <a href="#home" className="text-xs text-stone-300 hover:text-white">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
