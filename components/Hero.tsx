
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[#faf9f6] px-6 pb-16 pt-16 lg:px-10 lg:pb-24 lg:pt-20"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a58b6c]">
              Interior Design Studio
            </p>

            <h1 className="mt-7 font-serif text-5xl leading-[1.12] tracking-tight text-stone-900 sm:text-6xl lg:text-7xl">
              Spaces that
              <br />
              feel like
              <br />
              <span className="italic text-[#a58b6c]">
                home.
              </span>
            </h1>

            <p className="mt-7 max-w-md text-base leading-8 text-stone-500">
              We create thoughtful, timeless interiors that
              bring beauty, comfort and personality into
              everyday living.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                className="inline-flex items-center gap-3 bg-stone-900 px-7 py-4 text-sm font-medium text-white transition hover:bg-[#a58b6c]"
              >
                Explore Our Work
                <ArrowUpRight size={17} />
              </a>

              <a
                href="#about"
                className="text-sm font-semibold text-stone-700 transition hover:text-[#a58b6c]"
              >
                Discover Haven
              </a>
            </div>

            <div className="mt-14 flex gap-10 border-t border-stone-200 pt-7">
              <div>
                <p className="font-serif text-3xl text-stone-900">10+</p>
                <p className="mt-2 text-xs uppercase tracking-wider text-stone-500">
                  Years Experience
                </p>
              </div>

              <div>
                <p className="font-serif text-3xl text-stone-900">120+</p>
                <p className="mt-2 text-xs uppercase tracking-wider text-stone-500">
                  Projects Completed
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              className="min-h-[380px] bg-cover bg-center sm:min-h-[520px] lg:min-h-[600px]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85')",
              }}
              role="img"
              aria-label="Elegant contemporary living room interior"
            />

            <div className="absolute -bottom-5 left-4 bg-white px-6 py-5 shadow-lg sm:-left-8 sm:px-8">
              <p className="font-serif text-lg italic text-stone-900">
                Designed for living.
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-stone-500">
                Inspired by you
              </p>
            </div>
          </div>

        </div>

        <a
          href="#about"
          className="mt-20 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-stone-500 lg:inline-flex"
        >
          <ArrowDown size={16} />
          Scroll to explore
        </a>

      </div>
    </section>
  );
}
