"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";
import { content, type Locale } from "@/app/content";
import {
  submitContact,
  type ContactField,
  type ContactState,
} from "@/app/contact-action";

const email = "olha@olhazorina.de";

const fields: ContactField[] = ["name", "email", "interest", "message"];

const initialState: ContactState = {
  status: "idle",
  errors: {},
  values: { name: "", email: "", interest: "", message: "" },
  attempt: 0,
};

// Якщо серверна функція недоступна (немає звʼязку), введене не губиться.
async function send(
  previous: ContactState,
  data: FormData,
): Promise<ContactState> {
  try {
    return await submitContact(previous, data);
  } catch {
    const read = (key: ContactField) => String(data.get(key) ?? "");
    return {
      status: "failure",
      errors: {},
      values: {
        name: read("name"),
        email: read("email"),
        interest: read("interest"),
        message: read("message"),
      },
      attempt: previous.attempt + 1,
    };
  }
}

/** Заявка на проєкт: пошта й форма, яку перевіряє серверна функція. */
export function Contact({ locale }: { locale: Locale }) {
  const { title, form } = content[locale].contact;
  const [state, formAction, pending] = useActionState(send, initialState);
  const summary = useRef<HTMLDivElement>(null);
  const result = useRef<HTMLDivElement>(null);
  // Поля, які людина почала виправляти після останньої відповіді.
  const [edited, setEdited] = useState({
    attempt: 0,
    names: [] as ContactField[],
  });
  const isEdited = (name: ContactField) =>
    edited.attempt === state.attempt && edited.names.includes(name);

  const invalid = fields.filter((name) => state.errors[name]);
  const message = (name: ContactField) => {
    const code = state.errors[name];
    return code && form.errors[code];
  };

  // Після кожної невдалої спроби фокус переходить на зведення помилок.
  // Повідомлення про збій стоїть над формою: прокручуємо, щоб його було видно.
  // Після успіху форма зникає й сторінка коротшає, тому прокручуємо так само.
  useEffect(() => {
    if (state.status === "invalid") summary.current?.focus();
    if (state.status === "failure" || state.status === "success")
      result.current?.scrollIntoView({ block: "center" });
  }, [state]);

  const field = (name: ContactField) => ({
    id: `contact-${name}`,
    name,
    required: false,
    defaultValue: state.values[name],
    // Помилка біля поля зникає, щойно людина його виправляє. Зведення
    // лишається до наступної спроби, щоб форма не зсувалася під час друку.
    error: Boolean(state.errors[name]) && !isEdited(name),
    onChange: () => {
      if (!state.errors[name] || isEdited(name)) return;
      setEdited((current) => ({
        attempt: state.attempt,
        names: [
          ...(current.attempt === state.attempt ? current.names : []),
          name,
        ],
      }));
    },
    errorText: message(name),
    errorPrefix: form.errorPrefix,
  });

  const goTo = (name: ContactField) => (event: MouseEvent) => {
    event.preventDefault();
    document.getElementById(`contact-${name}`)?.focus();
  };

  // Повторне натискання під час надсилання нічого не робить.
  const handleSubmit = (event: FormEvent) => {
    if (pending) event.preventDefault();
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-8 py-section md:px-8 lg:px-page"
    >
      <div className="mx-auto flex max-w-page flex-col items-center gap-8">
        {/* Після успіху заклик зникає: замість нього заголовок про надсилання. */}
        {state.status !== "success" && (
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
        )}

        <div className="flex w-full flex-col gap-6 md:w-3/4 xl:w-3/5">
          {/* Область завжди в DOM, щоб скрінрідер прочитав результат. */}
          <div
            ref={result}
            role="status"
            className={`text-center text-body empty:-mb-6 ${state.status === "failure" ? "text-danger" : "text-ink"}`}
          >
            {state.status === "success" && (
              <div className="flex flex-col gap-3">
                <h2 id="contact-title" className="text-heading text-primary">
                  {form.successTitle}
                </h2>
                <p>{form.successText}</p>
              </div>
            )}
            {state.status === "failure" && form.failure}
          </div>

          {invalid.length > 0 && (
            <div
              ref={summary}
              tabIndex={-1}
              role="group"
              aria-labelledby="contact-errors-title"
              className="flex flex-col gap-3 border-2 border-danger bg-surface rounded-card p-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink md:p-8"
            >
              <h3 id="contact-errors-title" className="text-body text-ink">
                {form.summaryTitle}
              </h3>
              <ul className="flex flex-col gap-2">
                {invalid.map((name) => (
                  <li key={name}>
                    <a
                      href={`#contact-${name}`}
                      onClick={goTo(name)}
                      className="text-caption text-danger underline outline-offset-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      {message(name)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {state.status !== "success" && (
          <form
            noValidate
            action={formAction}
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-6 border border-t-4 border-line border-t-accent bg-surface rounded-card p-4 md:p-8"
          >
            {/* key: після відповіді поля створюються з поверненими значеннями. */}
            <div key={state.attempt} className="flex flex-col gap-6">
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
                label={form.message.label}
                placeholder={form.message.placeholder}
                counterText={form.counter}
                {...field("message")}
              />
            </div>
            {/* Пастка для ботів: людина її не бачить і не потрапляє в неї. */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-topic_ref">{form.trapLabel}</label>
              <input
                id="contact-topic_ref"
                name="topic_ref"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <Button
              type="submit"
              variant="text"
              size="lg"
              className="w-full"
              disabled={pending}
            >
              {pending ? form.sending : form.submit}
            </Button>
            <div className="flex flex-col gap-3 text-center">
              <p className="text-caption text-ink-muted">{form.note}</p>
              {/* Посиланням на Datenschutz стане, коли буде сторінка. */}
              <p className="text-caption text-ink-muted">{form.privacy}</p>
            </div>
          </form>
          )}
        </div>
      </div>
    </section>
  );
}
