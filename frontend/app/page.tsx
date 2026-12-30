// CookMate Homepage
// This file displays the main landing page.
// Change the headings, colors, and sections here.

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F4EF] text-[#172033]">
      {/* Navbar */}
      <header className="border-b border-[#EEE7E0] bg-white/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
          <Link href="/" className="flex flex-col">
            <span className="text-xl font-bold tracking-tight">
              CookMate
            </span>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#C65D2B]">
              KITCHEN
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#344054] md:flex">
            <a href="#features" className="hover:text-[#C65D2B]">
              Explore Recipes
            </a>
            <a href="#features" className="hover:text-[#C65D2B]">
              Meal Plans
            </a>
            <a href="#features" className="hover:text-[#C65D2B]">
              Pantry Stash
            </a>
            <a href="#about" className="hover:text-[#C65D2B]">
              About Us
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-semibold text-[#C65D2B] hover:bg-[#FFF0E5]"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-lg bg-[#D9652B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#BD5221]"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden px-6 py-24 text-center md:py-32">
          <div className="pointer-events-none absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#FBE4D1] opacity-60 blur-3xl" />

          <div className="relative mx-auto max-w-4xl">
            <span className="inline-block rounded-full border border-[#F1D7C3] bg-white px-5 py-2 text-xs font-bold tracking-[0.15em] text-[#C65D2B]">
              WELCOME TO COOKMATE KITCHEN
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Make Every Meal
              <br />
              <span className="text-[#D9652B]">
                Something Special.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-500 md:text-lg">
              Discover delicious recipes, plan your meals, and
              organize your kitchen in one simple place.
              Your cooking journey starts here.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/register"
                className="rounded-xl bg-gradient-to-r from-[#ED8735] to-[#D45F28] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:opacity-90"
              >
                Get Started
              </Link>

              <Link
                href="/login"
                className="rounded-xl border border-[#E8D6C8] bg-white px-8 py-4 text-sm font-semibold text-[#172033] transition hover:bg-[#FFF5EC]"
              >
                Already a Member? Login
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="bg-white px-6 py-20 md:px-12"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <p className="text-xs font-bold tracking-[0.2em] text-[#C65D2B]">
                WHY COOKMATE?
              </p>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Everything You Need in One Kitchen
              </h2>

              <p className="mt-4 text-sm text-gray-500">
                Make cooking easier, more organized, and more enjoyable.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Explore Recipes",
                  description:
                    "Discover tasty recipes and find inspiration for your next meal.",
                },
                {
                  title: "Meal Planning",
                  description:
                    "Plan your daily meals and keep your cooking routine organized.",
                },
                {
                  title: "Pantry Management",
                  description:
                    "Keep track of your kitchen ingredients in one convenient place.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[#F1E8DF] bg-[#FFFCF9] p-8 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-6 h-12 w-12 rounded-xl bg-[#FBE8D8]" />

                  <h3 className="text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="px-6 py-20 text-center"
        >
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C65D2B]">
              MADE FOR FOOD LOVERS
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Your Kitchen, Your Way.
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-500">
              CookMate helps you enjoy cooking by bringing recipes,
              meal planning, and kitchen organization together.
              Whether you are a beginner or love cooking every day,
              CookMate makes your experience simple and enjoyable.
            </p>

            <Link
              href="/register"
              className="mt-8 inline-block rounded-xl bg-[#D9652B] px-8 py-4 text-sm font-semibold text-white hover:bg-[#BD5221]"
            >
              Join CookMate
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#EEE7E0] bg-white px-6 py-6 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-gray-400 md:flex-row">
          <p>© 2026 CookMate Kitchen. All rights reserved.</p>

          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Help Center</span>
          </div>
        </div>
      </footer>
    </div>
  );
}