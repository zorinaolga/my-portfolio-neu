"use server";

// Перевіряє поля форми заявки й надсилає лист через Resend.
import { Resend } from "resend";

export type ContactField = "name" | "email" | "interest" | "message";
export type ContactError =
  | "name"
  | "emailEmpty"
  | "emailFormat"
  | "interest"
  | "message"
  | "messageLong";

export interface ContactState {
  status: "idle" | "invalid" | "success" | "failure";
  errors: Partial<Record<ContactField, ContactError>>;
  /** Введене, щоб повернути його в поля після скидання форми. */
  values: Record<ContactField, string>;
  /** Номер спроби: за ним поля перемальовуються. */
  attempt: number;
}

const messageLimit = 1000;
// Серверні межі: обмеження в браузері можна обійти.
const nameLimit = 100;
const emailLimit = 254;
const interestLimit = 100;

const mailFrom = "Портфоліо <forma@send.olhazorina.de>";
const mailTo = "olha@olhazorina.de";

// Сервер працює за UTC, тому часовий пояс заданий явно.
const sentAtFormat = new Intl.DateTimeFormat("uk-UA", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Europe/Berlin",
});

/** Надсилає лист із заявкою. false: не надіслано, причина в логах сервера. */
async function sendRequest(
  name: string,
  email: string,
  interest: string,
  message: string,
) {
  const key = process.env.RESEND_API_KEY;
  // Ключ не має потрапити в логи навіть усередині тексту помилки.
  const report = (error: unknown) => {
    const text =
      error instanceof Error
        ? (error.stack ?? error.message)
        : JSON.stringify(error);
    console.error(
      "Заявку не надіслано:",
      key ? text.replaceAll(key, "[ключ]") : text,
    );
  };

  try {
    if (!key) throw new Error("Немає змінної RESEND_API_KEY.");
    const resend = new Resend(key);
    // Тема листа — один рядок.
    const subjectName = name.replace(/\s+/g, " ");
    const { error } = await resend.emails.send({
      from: mailFrom,
      to: mailTo,
      replyTo: email,
      subject: `Заявка з сайту від ${subjectName}`,
      text: `Надіслано: ${sentAtFormat.format(new Date())} (за Берліном)\nІмʼя: ${name}\nПошта: ${email}\nНапрям: ${interest}\n\nПовідомлення:\n${message}`,
    });
    if (!error) return true;
    report(error);
  } catch (error) {
    report(error);
  }
  return false;
}

export async function submitContact(
  previous: ContactState,
  data: FormData,
): Promise<ContactState> {
  const read = (key: string) => {
    const value = data.get(key);
    // Браузер надсилає перенесення рядка як два символи, а лічить як один.
    return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
  };
  const values = {
    name: read("name"),
    email: read("email"),
    interest: read("interest"),
    message: read("message"),
  };
  const result = { values, errors: {}, attempt: previous.attempt + 1 };

  // Пастка для ботів: відповідь як на успіх, але нічого не робимо.
  if (read("topic_ref")) return { ...result, status: "success" };

  const name = values.name.trim().slice(0, nameLimit);
  const email = values.email.trim();
  const interest = values.interest.trim().slice(0, interestLimit);
  const message = values.message.trim();
  const errors: ContactState["errors"] = {};

  if (!name) errors.name = "name";
  if (!email) errors.email = "emailEmpty";
  else if (
    email.length > emailLimit ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  )
    errors.email = "emailFormat";
  if (!interest) errors.interest = "interest";
  if (!message) errors.message = "message";
  else if (message.length > messageLimit) errors.message = "messageLong";

  if (Object.keys(errors).length > 0)
    return { ...result, errors, status: "invalid" };

  const sent = await sendRequest(name, email, interest, message);
  return { ...result, status: sent ? "success" : "failure" };
}
