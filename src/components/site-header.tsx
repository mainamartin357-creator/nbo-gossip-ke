"use client";

import Link from "next/link";
import { useState } from "react";
import { categories } from "@/lib/site-data";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  function closePanels() {
    setMenuOpen(false);
    setSearchOpen(false);
  }

  return (
    <>
      <div className="bg-fuchsia-700 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs font-semibold sm:px-6 sm:text-sm lg:px-8">
          <p>Kenya&apos;s entertainment and trending news platform</p>
          <p className="hidden sm:block">Nairobi • Kenya • Trending</p>
        </div>
      </div>

      <header className="relative z-40 border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3"
            onClick={closePanels}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-fuchsia-700 text-xl font-black text-white sm:h-12 sm:w-12">
              N
            </div>

            <div className="min-w-0">
              <p className="truncate text-2xl font-black tracking-tight sm:text-3xl">
                NBO <span className="text-fuchsia-700">Gossip</span>
              </p>

              <p className="truncate text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500 sm:text-xs">
                Nairobi is talking
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Open search"
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen((current) => !current);
                setMenuOpen(false);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 transition hover:border-fuchsia-700 hover:text-fuchsia-700 sm:w-auto sm:gap-2 sm:px-4"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>

              <span className="hidden text-sm font-bold sm:inline">
                Search
              </span>
            </button>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => {
                setMenuOpen((current) => !current);
                setSearchOpen(false);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 transition hover:border-fuchsia-700 hover:text-fuchsia-700 md:hidden"
            >
              {menuOpen ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-zinc-100 md:block">
          <div className="mx-auto flex max-w-7xl items-center gap-7 px-6 py-3 text-sm font-bold lg:px-8">
            <Link href="/" className="text-fuchsia-700">
              Home
            </Link>

            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="transition hover:text-fuchsia-700"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </nav>

        {searchOpen && (
          <div className="border-t border-zinc-200 bg-white">
            <form
              action="/search"
              className="mx-auto flex max-w-7xl gap-2 px-4 py-4 sm:px-6 lg:px-8"
            >
              <label htmlFor="site-search" className="sr-only">
                Search NBO Gossip
              </label>

              <input
                id="site-search"
                name="q"
                type="search"
                autoFocus
                placeholder="Search celebrities, music, lifestyle..."
                className="min-w-0 flex-1 rounded-xl border border-zinc-300 px-4 py-3 outline-none transition focus:border-fuchsia-700"
              />

              <button
                type="submit"
                className="rounded-xl bg-fuchsia-700 px-5 py-3 text-sm font-black text-white transition hover:bg-fuchsia-800"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {menuOpen && (
          <nav
            id="mobile-menu"
            className="border-t border-zinc-200 bg-white md:hidden"
          >
            <div className="grid gap-1 px-4 py-4">
              <Link
                href="/"
                onClick={closePanels}
                className="rounded-xl bg-fuchsia-50 px-4 py-3 font-bold text-fuchsia-700"
              >
                Home
              </Link>

              {categories.map((category) => (
                <Link
                  key={category.href}
                  href={category.href}
                  onClick={closePanels}
                  className="rounded-xl px-4 py-3 font-bold transition hover:bg-fuchsia-50 hover:text-fuchsia-700"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
