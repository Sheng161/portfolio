import { Mail, Send } from "lucide-react";
import ContactButton from "../components/ContactButton";
import PageTransition from "../components/PageTransition";
import { emailUrl, telegramUrl } from "../data/contact";

export default function Contacts() {
  return (
    <PageTransition>
      <section className="flex min-h-screen items-center px-4 py-28 sm:px-6">
        <div className="mx-auto w-full max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-neon-lime/80">
            Контакты
          </p>
          <h1 className="mt-5 text-balance text-4xl font-black tracking-normal sm:text-6xl">
            Обсудим проект
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/64 sm:text-lg">
            Две быстрые точки связи. Telegram для живого диалога, email для брифа, ТЗ и деталей.
          </p>

          <div className="mt-10 grid gap-4">
            <ContactButton
              href={telegramUrl}
              label="Написать в Telegram"
              icon={Send}
              accent="cyan"
            />
            <ContactButton
              href={emailUrl}
              label="Написать на почту"
              icon={Mail}
              accent="rose"
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
