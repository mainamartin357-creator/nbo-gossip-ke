const categories = [
  "Celebrities",
  "Music",
  "Influencers",
  "TV & Film",
  "Relationships",
  "Lifestyle",
  "Viral",
];

const latestStories = [
  {
    category: "Celebrities",
    title: "What everyone is talking about in Kenya’s entertainment scene",
    excerpt:
      "Catch up on the personalities, public appearances, and conversations attracting attention across the country.",
    time: "25 minutes ago",
  },
  {
    category: "Music",
    title: "Kenyan artists prepare exciting new releases",
    excerpt:
      "Fresh sounds and collaborations continue to shape Kenya’s growing music industry.",
    time: "1 hour ago",
  },
  {
    category: "Influencers",
    title: "Content creators transform Kenya’s digital culture",
    excerpt:
      "Comedy, fashion, lifestyle, and relationship content are attracting larger audiences online.",
    time: "2 hours ago",
  },
  {
    category: "Lifestyle",
    title: "Nairobi events generating the biggest conversations",
    excerpt:
      "From launches and concerts to fashion events, Nairobi’s social calendar remains busy.",
    time: "3 hours ago",
  },
];

const trendingStories = [
  "The Kenyan entertainers attracting attention this week",
  "Fashion moments that dominated Nairobi’s latest events",
  "Why local celebrity interviews are becoming more popular",
  "How social media is changing entertainment reporting",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-950">
      <div className="bg-fuchsia-700 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-sm sm:px-6 lg:px-8">
          <p>Kenya&apos;s entertainment and trending news platform</p>
          <p className="hidden sm:block">Nairobi • Kenya • Trending</p>
        </div>
      </div>

      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-fuchsia-700 text-xl font-black text-white">
              N
            </div>

            <div>
              <p className="text-3xl font-black tracking-tight">
                NBO <span className="text-fuchsia-700">Gossip</span>
              </p>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-zinc-500">
                Nairobi is talking
              </p>
            </div>
          </a>

          <button
            type="button"
            className="rounded-full border border-zinc-300 px-5 py-2 text-sm font-bold transition hover:border-fuchsia-700 hover:text-fuchsia-700"
          >
            Search
          </button>
        </div>

        <nav className="border-t border-zinc-100">
          <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 py-3 text-sm font-bold sm:px-6 lg:px-8">
            <a href="#" className="whitespace-nowrap text-fuchsia-700">
              Home
            </a>

            {categories.map((category) => (
              <a
                key={category}
                href="#latest"
                className="whitespace-nowrap transition hover:text-fuchsia-700"
              >
                {category}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <section className="border-b border-fuchsia-200 bg-fuchsia-50">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <span className="shrink-0 rounded-full bg-fuchsia-700 px-4 py-1 text-xs font-black uppercase tracking-wider text-white">
            Trending
          </span>

          <p className="truncate text-sm font-semibold">
            Celebrity appearances, new music, viral conversations, and Nairobi
            entertainment stories are making headlines.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        <article className="relative min-h-[480px] overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-950 via-purple-950 to-fuchsia-800 p-7 text-white lg:col-span-8 lg:p-10">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[55px] border-white/5" />
          <div className="absolute -bottom-32 left-20 h-80 w-80 rounded-full border-[45px] border-fuchsia-300/10" />

          <div className="relative flex h-full flex-col justify-end">
            <span className="mb-4 w-fit rounded-full bg-fuchsia-600 px-4 py-1 text-xs font-black uppercase tracking-wider">
              Cover Story
            </span>

            <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Nairobi entertainment never stops talking
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-200 sm:text-lg">
              NBO Gossip brings you Kenyan celebrity news, music, influencers,
              lifestyle stories, and the conversations taking over social media.
            </p>

            <div className="mt-6 flex items-center gap-3 text-sm text-zinc-300">
              <span>By NBO Gossip Desk</span>
              <span>•</span>
              <span>Featured</span>
            </div>
          </div>
        </article>

        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <article className="flex min-h-[225px] flex-col justify-end rounded-3xl bg-gradient-to-br from-orange-500 to-rose-800 p-6 text-white">
            <span className="mb-3 w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-black uppercase">
              Music
            </span>

            <h2 className="text-2xl font-black leading-tight">
              New Kenyan sounds capture online attention
            </h2>

            <p className="mt-3 text-sm text-orange-50">
              Artists and producers are introducing fresh collaborations and
              memorable releases.
            </p>
          </article>

          <article className="flex min-h-[225px] flex-col justify-end rounded-3xl bg-gradient-to-br from-blue-700 to-purple-950 p-6 text-white">
            <span className="mb-3 w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-black uppercase">
              Influencers
            </span>

            <h2 className="text-2xl font-black leading-tight">
              Digital creators drive Kenya&apos;s latest conversations
            </h2>

            <p className="mt-3 text-sm text-blue-50">
              Comedy, fashion, relationships, and lifestyle content continue to
              attract large audiences.
            </p>
          </article>
        </div>
      </section>

      <section
        id="latest"
        className="mx-auto grid max-w-7xl gap-8 px-4 pb-14 sm:px-6 lg:grid-cols-12 lg:px-8"
      >
        <div className="lg:col-span-8">
          <div className="mb-6 flex items-end justify-between border-b-2 border-zinc-950 pb-3">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-fuchsia-700">
                Fresh Stories
              </p>
              <h2 className="text-3xl font-black">Latest Gossip</h2>
            </div>

            <a href="#" className="text-sm font-bold text-fuchsia-700">
              View all
            </a>
          </div>

          <div className="divide-y divide-zinc-200 rounded-3xl border border-zinc-200 bg-white px-5">
            {latestStories.map((story) => (
              <article
                key={story.title}
                className="grid gap-5 py-6 sm:grid-cols-[160px_1fr]"
              >
                <div className="flex min-h-28 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-700 to-purple-950 p-4 text-center text-lg font-black text-white">
                  {story.category}
                </div>

                <div>
                  <div className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
                    <span className="text-fuchsia-700">{story.category}</span>
                    <span className="text-zinc-400">{story.time}</span>
                  </div>

                  <h3 className="text-xl font-black leading-snug transition hover:text-fuchsia-700 sm:text-2xl">
                    <a href="#">{story.title}</a>
                  </h3>

                  <p className="mt-2 leading-7 text-zinc-600">
                    {story.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-3xl bg-zinc-950 p-6 text-white">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-fuchsia-400">
              Most Read
            </p>

            <h2 className="mt-1 text-3xl font-black">Trending Now</h2>

            <div className="mt-5 divide-y divide-white/15">
              {trendingStories.map((story, index) => (
                <article
                  key={story}
                  className="grid grid-cols-[42px_1fr] gap-3 py-5"
                >
                  <span className="text-3xl font-black text-fuchsia-500">
                    {index + 1}
                  </span>

                  <h3 className="font-bold leading-6">
                    <a href="#" className="transition hover:text-fuchsia-400">
                      {story}
                    </a>
                  </h3>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-6">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-fuchsia-700">
              Stay Updated
            </p>

            <h2 className="mt-2 text-2xl font-black">
              Get the latest stories in your inbox
            </h2>

            <p className="mt-3 leading-7 text-zinc-600">
              Receive entertainment news, trending stories, and weekly
              highlights from across Kenya.
            </p>

            <form className="mt-5 space-y-3">
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none transition focus:border-fuchsia-700"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-fuchsia-700 px-4 py-3 font-black text-white transition hover:bg-fuchsia-800"
              >
                Subscribe
              </button>
            </form>
          </div>
        </aside>
      </section>

      <footer className="bg-zinc-950 text-zinc-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <p className="text-2xl font-black text-white">
              NBO <span className="text-fuchsia-500">Gossip</span>
            </p>

            <p className="mt-3 max-w-sm leading-7 text-zinc-400">
              Kenyan entertainment news covering celebrities, music,
              influencers, television, lifestyle, and viral conversations.
            </p>
          </div>

          <div>
            <p className="font-black text-white">Categories</p>

            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {categories.slice(0, 6).map((category) => (
                <a key={category} href="#latest" className="hover:text-white">
                  {category}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-black text-white">Information</p>

            <div className="mt-3 grid gap-2 text-sm">
              <a href="#" className="hover:text-white">
                About us
              </a>
              <a href="#" className="hover:text-white">
                Contact
              </a>
              <a href="#" className="hover:text-white">
                Editorial policy
              </a>
              <a href="#" className="hover:text-white">
                Corrections
              </a>
              <a href="#" className="hover:text-white">
                Privacy
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-zinc-500">
          © 2026 NBO Gossip. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
