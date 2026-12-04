"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";
import { content, type Locale } from "@/app/content";

const email = "olha@olhazorina.de";

type Field = "name" | "email" | "interest" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success" | "failure";

// Надсилання ще не підключене, тому заявка чесно вважається ненадісланою.
// Коли зʼявиться сервер, довжину повідомлення перевіряти й там.
async function send(data: FormData): Promise<boolean> {
  void data;
  return false;
}

/** Заявка на проєкт: пошта й форма з перевіркою полів. */
export function Contact({ locale }: { locale: Locale }) {
  const { title, form } = content[locale].contact;
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = (data: FormData): Errors => {
    const value = (name: Field) => String(data.get(name) ?? "").trim();
    const found: Errors = {};
    if (!value("name")) found.name = form.errors.name;
    if (!value("email")) found.email = form.errors.emailEmpty;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")))
      found.email = form.errors.emailFormat;
    if (!value("interest")) found.interest = form.errors.interest;
    if (!value("message")) found.message = form.errors.message;
    return found;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const element = event.currentTarget;
    const data = new FormData(element);
    const found = validate(data);
    setErrors(found);
    setStatus("idle");

    // Фокус на перше поле з помилкою.
    const first = Object.keys(found)[0];
    if (first) {
      element.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const sent = await send(data).catch(() => false);
    setStatus(sent ? "success" : "failure");
    if (sent) element.reset();
  };

  // Помилка зникає, щойно людина виправляє поле.
  // id сталий, щоб на поле можна було послатися (#contact-email).
  const field = (name: Field) => ({
    id: `contact-${name}`,
    name,
    errorPrefix: form.errorPrefix,
    error: Boolean(errors[name]),
    errorText: errors[name],
    onChange: () =>
      setErrors((current) => ({ ...current, [name]: undefined })),
  });

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-4 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 id="contact-title" className="text-heading text-primary">
            {title}
          </h2>
          <p className="text-caption text-ink-muted">{form.emailLabel}</p>
          <a
            href={`mailto:${email}`}
            className="text-body underline outline-offset-2 hover:text-primary focus-visible:outline-2 focus-visible:outline-ink"
          >
            {email}
          </a>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-6 border border-t-4 border-line border-t-accent bg-surface rounded-card p-4 md:w-3/4 md:p-8 xl:w-3/5"
        >
          <div className="grid items-start gap-6 md:grid-cols-2">
            <FormField
              variant="name"
              label={form.name.label}
              placeholder={form.name.placeholder}
              {...field("name")}
            />
            <FormField
              variant="email"
              label={form.email.label}
              placeholder={form.email.placeholder}
              {...field("email")}
            />
          </div>
          <FormField
            variant="interest"
            label={form.interest.label}
            placeholder={form.interest.placeholder}
            options={[...form.interest.options]}
            {...field("interest")}
          />
          <FormField
            variant="project"
            required
            label={form.message.label}
            placeholder={form.message.placeholder}
            counterText={form.counter}
            {...field("message")}
          />
          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={status === "sending"}
          >
            {status === "sending" ? form.sending : form.submit}
          </Button>
          <div className="flex flex-col gap-3 text-center">
            <p className="text-caption text-ink-muted">{form.note}</p>
            {/* Посиланням на Datenschutz стане, коли буде сторінка. */}
            <p className="text-caption text-ink-muted">{form.privacy}</p>
            {/* Область завжди в DOM, щоб скрінрідер прочитав результат. */}
            <p
              role="status"
              className={`text-body empty:-mt-3 ${status === "failure" ? "text-danger" : "text-ink"}`}
            >
              {status === "success" && form.success}
              {status === "failure" && form.failure}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
