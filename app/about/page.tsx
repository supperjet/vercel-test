import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于我们ggg",
  description: "了解山海旅行的品牌故事、价值观与团队。",
};

const values = [
  {
    icon: "🌍",
    title: "敬畏自然",
    desc: "坚持负责任的旅行，减少足迹，尊重在地文化与生态。",
  },
  {
    icon: "🤝",
    title: "真诚连接",
    desc: "与本地人做朋友，让旅行成为有温度的相遇，而非走马观花。",
  },
  {
    icon: "✨",
    title: "匠心打磨",
    desc: "每条线路亲自踩点、反复打磨，只把最好的体验交给你。",
  },
];

const team = [
  { name: "苏岚", role: "创始人 & 首席规划师", emoji: "🧗", bio: "走过 60+ 国家，相信旅行的本质是理解与被理解。" },
  { name: "林澈", role: "目的地产品总监", emoji: "📷", bio: "前地理摄影师，负责全球线路的踩点与打磨。" },
  { name: "周野", role: "在地向导领队", emoji: "🥾", bio: "十年户外领队经验，擅长高原与冰川线路。" },
  { name: "安然", role: "旅行管家", emoji: "💌", bio: "让每一次出行都省心安心，是她的最大乐趣。" },
];

const milestones = [
  { year: "2014", text: "山海旅行在上海成立，第一支 6 人小团队出发川西。" },
  { year: "2017", text: "推出「小众路线」产品线，足迹延伸至 20 个目的地。" },
  { year: "2021", text: "落地「在地向导」计划，与 300+ 本地伙伴深度合作。" },
  { year: "2025", text: "服务旅行者突破 20,000 人，覆盖 48 个目的地。" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-linear-to-br from-teal-600 to-cyan-800 text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-200">
            关于我们
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            山海之间，连接人与世界，123
          </h1>
          <p className="mt-4 max-w-2xl text-teal-50/90">
            山海旅行成立于 2014 年，是一家专注深度与定制旅行的品牌。
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              品牌故事
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900">
              从一次说走就走的旅行开始
            </h2>
            <div className="mt-6 space-y-4 text-stone-600 leading-relaxed">
              <p>
                2014 年，创始团队在一次川西徒步中相识。那段没有攻略、跟着当地牧民翻山越岭的日子，让他们第一次感受到——真正的旅行，从来不在景点里，而在人与土地的连接中。
              </p>
              <p>
                于是，山海旅行成立了。我们不追逐热门榜单，而是走进一个地方最日常的生活：住进当地人的家，吃一顿家常饭，听一段只在篝火边流传的故事。
              </p>
              <p>
                十二年过去，我们的足迹覆盖了 48 个目的地。但最初的信念从未改变：去看更远的世界，也走近更真的生活。
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-linear-to-br from-teal-500 to-cyan-600 p-6 text-white">
              <div className="text-4xl">🗻</div>
              <div className="mt-3 text-3xl font-bold">48</div>
              <div className="mt-1 text-sm text-teal-100">目的地</div>
            </div>
            <div className="rounded-2xl bg-linear-to-br from-amber-400 to-orange-500 p-6 text-white">
              <div className="text-4xl">🤝</div>
              <div className="mt-3 text-3xl font-bold">300+</div>
              <div className="mt-1 text-sm text-amber-100">在地伙伴</div>
            </div>
            <div className="rounded-2xl bg-linear-to-br from-purple-400 to-indigo-600 p-6 text-white">
              <div className="text-4xl">🧳</div>
              <div className="mt-3 text-3xl font-bold">20,000+</div>
              <div className="mt-1 text-sm text-purple-100">旅行者</div>
            </div>
            <div className="rounded-2xl bg-linear-to-br from-rose-400 to-pink-600 p-6 text-white">
              <div className="text-4xl">⭐</div>
              <div className="mt-3 text-3xl font-bold">4.9</div>
              <div className="mt-1 text-sm text-rose-100">平均评分</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              我们的价值观
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              坚持做对的事
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-black/5 bg-stone-50 p-7 text-center"
              >
                <div className="text-4xl">{v.icon}</div>
                <h3 className="mt-4 text-lg font-semibold text-stone-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            一路走来
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            我们的足迹
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <ol className="relative space-y-8 border-l border-teal-200 pl-8">
            {milestones.map((m) => (
              <li key={m.year} className="relative">
                <span className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold text-white ring-4 ring-teal-50">
                  {m.year.slice(2)}
                </span>
                <div className="font-semibold text-teal-700">{m.year}</div>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">
                  {m.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              核心团队
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              一群真正热爱旅行的人
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div
                key={m.name}
                className="rounded-2xl border border-black/5 bg-stone-50 p-6 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-teal-100 to-cyan-100 text-3xl">
                  {m.emoji}
                </div>
                <h3 className="mt-4 font-semibold text-stone-900">{m.name}</h3>
                <p className="text-xs font-medium text-teal-600">{m.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-500">
                  {m.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
