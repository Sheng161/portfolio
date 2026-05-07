import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import AbstractShape from "../components/AbstractShape";
import HeroShowcase from "../components/HeroShowcase";
import PageTransition from "../components/PageTransition";
import SectionReveal from "../components/SectionReveal";

const skills = [
  "Разработка сайтов под ключ с нуля и на WordPress",
  "Frontend + backend, адаптивная верстка",
  "Backend разработка и API на Node.js / Python",
  "Проектирование баз данных PostgreSQL / SQL",
  "Разработка Telegram-ботов полного цикла",
  "Интеграции с внешними сервисами и CRM",
  "Desktop-приложения для Windows / macOS"
];

const services = [
  "Сайт под ключ для бизнеса, портфолио или интернет-магазин",
  "Telegram-бот с интеграцией в сайт и личным кабинетом",
  "Бот-магазин, система автоматизации или парсер",
  "Проектирование и оптимизация баз данных",
  "Разработка desktop-приложений для ПК"
];

export default function Home() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden px-4 pb-10 pt-28 sm:px-6 lg:pb-12 lg:pt-32">
        <HeroShowcase />
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="mx-auto max-w-5xl text-balance text-5xl font-black tracking-normal sm:text-7xl lg:text-8xl">
            <span className="animated-text-gradient">Артём</span>
          </h1>

          <div className="mx-auto mt-5 max-w-3xl space-y-3 text-balance text-base leading-7 text-white/72 sm:text-lg">
            <p>
              Здравствуйте! Я Артём, full-stack разработчик. Создаю сайты под ключ, Telegram-ботов
              и desktop-приложения.
            </p>
            <p>
              Разрабатываю сайты от лендинга до интернет-магазина: как с нуля на чистом коде, так и
              на WordPress. Проектирую архитектуру, делаю адаптивную верстку, backend и базу данных.
            </p>
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/projects"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-base font-black text-ink transition duration-200 hover:-translate-y-0.5 hover:scale-[1.01]"
            >
              Мои проекты
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contacts"
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/12 bg-white/[0.055] px-6 py-4 text-base font-bold text-white/78 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/28 hover:text-white"
            >
              Связаться
            </Link>
          </div>

          <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
            {[
              ["Проектов", "50+", "Различных проектов для себя и на заказ"],
              ["Стек", "React, TypeScript, C# / C++, Python, WordPress"],
              ["Формат", "SPA"]
            ].map(([label, value, caption]) => (
              <div
                key={label}
                className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-md"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/38">
                  {label}
                </p>
                <p className="mt-2 break-words text-xl font-black leading-tight text-white sm:text-2xl">
                  {value}
                </p>
                {caption && <p className="mt-3 text-sm leading-5 text-white/58">{caption}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:py-16" id="about">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.86fr] lg:items-center">
          <div>
            <SectionReveal>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-neon-rose/80">
                О себе
              </p>
              <h2 className="mt-4 text-balance text-4xl font-black tracking-normal sm:text-5xl">
                Full-stack веб-разработчик, TG-боты и ПК-приложения.
              </h2>
            </SectionReveal>

            <div className="mt-6 space-y-4 text-base leading-7 text-white/68">
              <SectionReveal delay={0.08}>
                <p>
                  Делаю проекты под ключ: от идеи и структуры до готового интерфейса, backend,
                  базы данных, интеграций и запуска. Работаю как с чистым кодом, так и с WordPress,
                  если задаче нужен быстрый и удобный CMS-подход.
                </p>
              </SectionReveal>
              <SectionReveal delay={0.16}>
                <p>
                  Пишу чистый, масштабируемый код, соблюдаю сроки и всегда стараюсь предложить
                  лучшее решение для задачи клиента. Напишите мне перед заказом, и мы обсудим ваш
                  проект.
                </p>
              </SectionReveal>
            </div>
          </div>

          <SectionReveal delay={0.12}>
            <AbstractShape />
          </SectionReveal>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:pb-28">
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
          {[
            ["Мои навыки", skills],
            ["Чем могу помочь", services]
          ].map(([title, items]) => (
            <SectionReveal key={title as string}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-md sm:p-7">
                <h3 className="text-2xl font-black text-white">{title as string}</h3>
                <ul className="mt-5 space-y-3 text-left text-sm leading-6 text-white/68 sm:text-base">
                  {(items as string[]).map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
