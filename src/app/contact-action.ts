"use server";

// Поки лише перевіряє поля: лист не надсилається. Надсилання — наступний крок.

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

  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactState["errors"] = {};

  if (!name) errors.name = "name";
  if (!email) errors.email = "emailEmpty";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "emailFormat";
  if (!values.interest.trim()) errors.interest = "interest";
  if (!message) errors.message = "message";
  else if (message.length > messageLimit) errors.message = "messageLong";

  const invalid = Object.keys(errors).length > 0;
  return { ...result, errors, status: invalid ? "invalid" : "success" };
}
