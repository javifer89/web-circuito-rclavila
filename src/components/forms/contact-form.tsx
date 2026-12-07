"use client";

import { useState } from "react";
import { site, whatsappUrl } from "@/content/site";
import { Field, ConsentField, inputClass } from "@/components/forms/fields";
import { cn } from "@/lib/cn";

type FormMode = "mailto" | "formspree";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  consent: boolean;
};

type SubmitState = "idle" | "submitting" | "success" | "error";

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  topic: "Información general",
  message: "",
  consent: false,
};

export function ContactForm({
  formMode = "formspree",
  formspreeId = "xppdpgdo",
}: {
  formMode?: FormMode;
  formspreeId?: string;
}) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<SubmitState>("idle");

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    if (status === "success" || status === "error") setStatus("idle");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!values.consent) return;

    if (formMode === "formspree" && formspreeId) {
      setStatus("submitting");
      try {
        const formData = new FormData(event.currentTarget);
        const response = await fetch(`https://formspree.io/${formspreeId}`, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) throw new Error(`Formspree respondió ${response.status}`);

        setValues(initialValues);
        setStatus("success");
      } catch (error) {
        console.error("Error enviando a Formspree:", error);
        setStatus("error");
      }
      return;
    }

    if (formMode === "mailto") {
      const subject = `Web · ${values.topic} · ${values.name}`;
      const body = [
        `Nombre: ${values.name}`,
        `Email: ${values.email}`,
        `Teléfono: ${values.phone}`,
        `Asunto: ${values.topic}`,
        "",
        "Mensaje:",
        values.message,
      ].join("\n");

      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;
    }
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} className="relative grid gap-5">
      {/* Honeypot: hidden from users, Formspree drops submissions that fill it. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-company">No rellenar este campo</label>
        <input
          id="contact-company"
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre y apellidos" htmlFor="contact-name" required>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={inputClass}
            placeholder="Nombre y apellidos"
            autoComplete="name"
          />
        </Field>

        <Field label="Email" htmlFor="contact-email" required>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            className={inputClass}
            placeholder="tu@email.com"
            autoComplete="email"
          />
        </Field>

        <Field label="Teléfono" htmlFor="contact-phone">
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            className={inputClass}
            placeholder="600 000 000"
            autoComplete="tel"
          />
        </Field>

        <Field label="Asunto" htmlFor="contact-topic" required>
          <select
            id="contact-topic"
            name="topic"
            required
            value={values.topic}
            onChange={(event) => update("topic", event.target.value)}
            className={inputClass}
          >
            <option value="Información general">Información general</option>
            <option value="Quiero hacerme socio">Quiero hacerme socio</option>
            <option value="Alquiler de pista">Alquiler de pista</option>
            <option value="Eventos y carreras">Eventos y carreras</option>
            <option value="Prensa y colaboraciones">Prensa y colaboraciones</option>
          </select>
        </Field>
      </div>

      <Field label="Mensaje" htmlFor="contact-message" required>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={inputClass}
          placeholder="Cuéntanos qué necesitas..."
        />
      </Field>

      <ConsentField
        id="contact-consent"
        checked={values.consent}
        onChange={(value) => update("consent", value)}
      >
        He leído y acepto la{" "}
        <a href="/legal" className="text-dust underline underline-offset-2 hover:text-accent">
          política de privacidad
        </a>
        .
      </ConsentField>

      {status === "success" ? (
        <p
          role="status"
          className="border border-lime/40 bg-lime/[0.06] px-4 py-3 text-sm text-lime"
        >
          Mensaje enviado. Te responderemos en horario de oficina.
        </p>
      ) : null}

      {status === "error" ? (
        <p
          role="alert"
          className="border border-accent/50 bg-accent/[0.08] px-4 py-3 text-sm text-accent-soft"
        >
          No se pudo enviar el mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.
        </p>
      ) : null}

      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className={cn(
            "flex-1 bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-asphalt transition-colors hover:bg-accent-soft",
            submitting && "cursor-not-allowed opacity-70",
          )}
        >
          {submitting ? "Enviando…" : "Enviar formulario"}
        </button>
        <a
          href={whatsappUrl(
            `Hola, consultas del sitio web. Nombre: ${values.name} - Email: ${values.email} - Tema: ${values.topic}`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center border border-line px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-dust transition-colors hover:border-dust hover:bg-surface-2"
        >
          Continuar por WhatsApp
        </a>
      </div>
    </form>
  );
}

export default ContactForm;
