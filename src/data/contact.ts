const fallbackTelegram = "Shengen0_0";
const fallbackEmail = "Host61007@gmail.com";

export const contact = {
  telegramUsername: (import.meta.env.VITE_TELEGRAM_USERNAME || fallbackTelegram).replace(/^@/, ""),
  email: import.meta.env.VITE_CONTACT_EMAIL || fallbackEmail
};

export const telegramUrl = `https://t.me/${contact.telegramUsername}`;
export const emailUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
  "Вопрос по проекту"
)}`;
