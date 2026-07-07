import Link from "next/link";
import { categories, informationLinks } from "@/lib/site-data";

export default function SiteFooter() {
  return (
    <footer className="bg-zinc-950 text-zinc-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Link href="/" className="text-2xl font-black text-white">
            NBO <span className="text-fuchsia-500">Gossip</span>
          </Link>

          <p className="mt-3 max-w-sm leading-7 text-zinc-400">
            Kenyan entertainment news covering celebrities, music,
            influencers, television, lifestyle, and viral conversations.
          </p>
        </div>

        <div>
          <p className="font-black text-white">Categories</p>

          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="transition hover:text-white"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="font-black text-white">Information</p>

          <div className="mt-3 grid gap-2 text-sm">
            {informationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-zinc-500">
        © 2026 NBO Gossip. All rights reserved.
      </div>
    </footer>
  );
}
