import Link from "next/link";

const stats = [
  { value: "12+", label: "年深耕旅行" },
  { value: "48", label: "个目的地" },
  { value: "20,000+", label: "位旅行者" },
  { value: "4.9", label: "平均评分" },
];

const destinations = [
  { name: "冰岛", sub: "极光与冰川", emoji: "🧊", gradient: "from-sky-400 to-blue-600" },
  { name: "云南", sub: "风花雪月", emoji: "🏔️", gradient: "from-emerald-400 to-teal-600" },
  { name: "日本", sub: "古都巡礼", emoji: "⛩️", gradient: "from-rose-400 to-pink-600" },
  { name: "摩洛哥", sub: "沙漠星空", emoji: "🏜️", gradient: "from-amber-400 to-orange-600" },
  { name: "新西兰", sub: "纯净南岛", emoji: "🌿", gradient: "from-lime-400 to-green-600" },
  { name: "秘鲁", sub: "印加秘境", emoji: "🦙", gradient: "from-purple-400 to-indigo-600" },
];

const features = [
  {
    icon: "🧭",
    title: "深度定制",
    desc: "一对一旅行顾问，从兴趣与预算出发，为你量身设计专属行程。",
  },
  {
    icon: "🗺️",
    title: "在地向导",
    desc: "本地资深向导带队，带你走进攻略之外最真实的风土人情。",
  },
  {
    icon: "🌲",
    title: "小众路线",
    desc: "避开人潮与打卡点，探索少有人知的隐秘风景与私藏体验。",
  },
  {
    icon: "🛡️",
    title: "全程无忧",
    desc: "交通、住宿、签证、保险一站式安排，24 小时管家随时待命。",
  },
];

const testimonials = [
  {
    quote:
      "冰岛环岛的 8 天是我人生中最难忘的一段旅程，向导带着我们在没人打扰的旷野里追到了极光。",
    name: "林小姐",
    role: "冰岛环岛 · 2025",
  },
  {
    quote:
      "从行程设计到落地执行都无可挑剔，很多当地的小店和体验是自由行绝对找不到的。",
    name: "陈先生",
    role: "日本关西 · 2025",
  },
  {
    quote:
      "带父母去云南，行程节奏安排得刚刚好，管家全程贴心，全家都玩得很安心。",
    name: "王女士",
    role: "云南秘境 · 2024",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-teal-600 via-teal-700 to-cyan-800 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-teal-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm backdrop-blur">
            🌏 深度定制旅行 · 专注在地体验
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            去看更远的世界
            <span className="block text-teal-200">也走近更真的生活</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-teal-50/90">
            山海旅行带你穿越 48 个目的地，用当地人的方式去旅行。不赶路，去感受。
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-teal-700 shadow-lg transition-transform hover:-translate-y-0.5"
            >
              查看精选行程
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              了解我们
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-black/5 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-12 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold text-teal-600 sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm text-stone-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Destinations */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            精选目的地
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            下一站，去哪里
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-stone-500">
            从极地冰川到热带海岛，总有一片山海在等你。
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <div
              key={d.name}
              className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div
                className={`flex h-40 items-center justify-center bg-linear-to-br ${d.gradient} text-6xl transition-transform duration-300 group-hover:scale-105`}
              >
                {d.emoji}
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-stone-900">{d.name}</h3>
                <p className="mt-1 text-sm text-stone-500">{d.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              为什么选择我们
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              让每一次出发都值得
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-black/5 bg-stone-50 p-6 transition-colors hover:bg-teal-50/50"
              >
                <div className="text-3xl">{f.icon}</div>
                <h3 className="mt-4 text-lg font-semibold text-stone-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            旅行者评价
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            他们与山海的故事
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
            >
              <div className="text-amber-400">★★★★★</div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-stone-700">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 border-t border-black/5 pt-4">
                <div className="font-semibold text-stone-900">{t.name}</div>
                <div className="text-xs text-stone-400">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-teal-600 to-cyan-700 px-8 py-14 text-center text-white sm:px-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            准备好了吗？一起出发
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-teal-50/90">
            告诉我们你的旅行想法，专属顾问将在 24 小时内与你联系。
          </p>
          <Link
            href="/projects"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-teal-700 shadow-lg transition-transform hover:-translate-y-0.5"
          >
            开始规划旅程
          </Link>
        </div>
      </section>
    </>
  );
}
