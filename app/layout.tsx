import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "山海旅行 SHANHAI · 去看更远的世界",
    template: "%s · 山海旅行",
  },
  description:
    "山海旅行是一家专注于深度与定制旅行的品牌，用在地体验带你去看更远的世界。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>

        <footer className="border-t border-black/5 bg-stone-900 text-stone-300">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-teal-500 to-cyan-600 text-lg font-bold text-white">
                  山
                </span>
                <span className="text-lg font-semibold text-white">山海旅行</span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">
                山海旅行成立于 2014 年，专注深度与定制旅行。我们相信，真正的旅行不是打卡，而是走进一个地方的生活方式。
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                快速导航
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-teal-400"
                  >
                    首页
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects"
                    className="transition-colors hover:text-teal-400"
                  >
                    项目介绍
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-teal-400"
                  >
                    关于我们
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                联系我们
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-400">
                {/* <li>📞 400-800-2014</li> */}
                <li>support@finerhours.com</li>
                {/* <li>📍 上海市徐汇区龙腾大道 288 号</li> */}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-stone-500 sm:flex-row">
              <span>© {new Date().getFullYear()} Finer Hours Global Universal Co., Limited 保留所有权利。</span>
              <span>去看更远的世界 🌏</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
