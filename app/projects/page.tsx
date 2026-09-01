import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "项目介绍",
  description: "山海旅行的精选旅行项目，涵盖自然探索、人文深度、亲子研学与奢享度假。",
};

const categories = ["全部", "自然探索", "人文深度", "亲子研学", "奢享度假"];

type Project = {
  name: string;
  desc: string;
  emoji: string;
  gradient: string;
  duration: string;
  price: string;
  rating: string;
  tags: string[];
};

const projects: Project[] = [
  {
    name: "冰岛极光环岛之旅",
    desc: "环冰岛一周，追逐极光、徒步冰川、泡蓝湖温泉，感受地球尽头的纯净与壮阔。",
    emoji: "🧊",
    gradient: "from-sky-400 to-blue-600",
    duration: "8 天 7 晚",
    price: "¥28,800",
    rating: "4.9",
    tags: ["自然探索", "极光"],
  },
  {
    name: "云南秘境徒步",
    desc: "深入雨崩与香格里拉，穿行梅里雪山脚下，在藏地村落里过一段慢生活。",
    emoji: "🏔️",
    gradient: "from-emerald-400 to-teal-600",
    duration: "6 天 5 晚",
    price: "¥8,600",
    rating: "4.8",
    tags: ["自然探索", "徒步"],
  },
  {
    name: "日本关西古都巡礼",
    desc: "从京都的庭院到奈良的鹿群，住町屋、学茶道，慢品千年古都的四季之美。",
    emoji: "⛩️",
    gradient: "from-rose-400 to-pink-600",
    duration: "7 天 6 晚",
    price: "¥12,800",
    rating: "4.9",
    tags: ["人文深度", "美食"],
  },
  {
    name: "摩洛哥沙漠星空",
    desc: "从马拉喀什的市集到撒哈拉的星空，骑着骆驼穿越红色沙丘，住进星空营地。",
    emoji: "🏜️",
    gradient: "from-amber-400 to-orange-600",
    duration: "9 天 8 晚",
    price: "¥16,800",
    rating: "4.7",
    tags: ["人文深度", "摄影"],
  },
  {
    name: "新西兰南岛自驾",
    desc: "沿南岛湖光山色一路向南，在皇后镇蹦极，在米尔福德峡湾看晨雾与海豚。",
    emoji: "🌿",
    gradient: "from-lime-400 to-green-600",
    duration: "10 天 9 晚",
    price: "¥23,800",
    rating: "4.9",
    tags: ["自然探索", "自驾"],
  },
  {
    name: "秘鲁马丘比丘徒步",
    desc: "沿印加古道徒步四天，在晨雾中登上失落的天空之城，感受安第斯文明。",
    emoji: "🦙",
    gradient: "from-purple-400 to-indigo-600",
    duration: "11 天 10 晚",
    price: "¥32,000",
    rating: "4.8",
    tags: ["自然探索", "徒步"],
  },
  {
    name: "川西亲子自然研学",
    desc: "带孩子在雪山与森林间观察动植物，露营观星，让自然成为最好的老师。",
    emoji: "🦌",
    gradient: "from-teal-400 to-cyan-600",
    duration: "6 天 5 晚",
    price: "¥9,800",
    rating: "4.8",
    tags: ["亲子研学", "露营"],
  },
  {
    name: "马尔代夫奢享度假",
    desc: "住进水上别墅，浮潜看珊瑚与鲸鲨，在印度洋的日落里享受彻底的放松。",
    emoji: "🏝️",
    gradient: "from-cyan-400 to-blue-500",
    duration: "6 天 5 晚",
    price: "¥25,800",
    rating: "4.9",
    tags: ["奢享度假", "海岛"],
  },
];

export default function ProjectsPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-linear-to-br from-teal-600 to-cyan-800 text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-200">
            项目介绍
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            精选旅行项目
          </h1>
          <p className="mt-4 max-w-2xl text-teal-50/90">
            每一条线路都由旅行规划师亲自踩点打磨，可自由定制、可私享成团。
          </p>
        </div>
      </section>

      {/* Filter chips */}
      <section className="border-b border-black/5 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-5 py-5">
          {categories.map((c, i) => (
            <span
              key={c}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                i === 0
                  ? "bg-teal-600 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* Project grid */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div
                className={`flex h-44 items-center justify-center bg-linear-to-br ${p.gradient} text-6xl transition-transform duration-300 group-hover:scale-105`}
              >
                {p.emoji}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h2 className="mt-3 text-lg font-semibold text-stone-900">
                  {p.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-500">
                  {p.desc}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4">
                  <div className="text-sm text-stone-500">
                    ⏱ {p.duration}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-amber-500">★ {p.rating}</span>
                    <span className="font-semibold text-teal-600">{p.price}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
