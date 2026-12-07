"use client";

import { useState } from "react";
import { site, whatsappUrl } from "@/content/site";
import { Field, ConsentField, inputClass } from "@/components/forms/fields";
import { cn } from "@/lib/cn";

type FormMode = "mailto" | "formspree";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  category: string;
  modality: string;
  payment: string;
  notes: string;
  consent: boolean;
};

type SubmitState = "idle" | "submitting" | "success" | "error";

const initialValues: FormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  birthDate: "",
  category: "Buggy 1/8",
  modality: "Cuota anual",
  payment: "Transferencia",
  notes: "",
  consent: false,
};

export function MembershipForm({
  formMode = "formspree",
  formspreeId = "xkjrjlrk",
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
      const fullName = `${values.firstName} ${values.lastName}`.trim();
      const subject = `Alta de socio · ${fullName}`;
      const body = [
        `Nombre: ${fullName}`,
        `Email: ${values.email}`,
        `Teléfono: ${values.phone}`,
        `Fecha de nacimiento: ${values.birthDate}`,
        `Categoría: ${values.category}`,
        `Modalidad de cuota: ${values.modality}`,
        `Forma de pago preferida: ${values.payment}`,
        "",
        `Comentarios: ${values.notes || "—"}`,
        "",
        "Solicito el alta como socio del club y declaro haber leído el reglamento interno.",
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
        <label htmlFor="membership-company">No rellenar este campo</label>
        <input
          id="membership-company"
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" htmlFor="membership-first-name" required>
          <input
            id="membership-first-name"
            type="text"
            name="firstName"
            required
            value={values.firstName}
            onChange={(event) => update("firstName", event.target.value)}
            className={inputClass}
            placeholder="Nombre"
            autoComplete="given-name"
          />
        </Field>

        <Field label="Apellidos" htmlFor="membership-last-name" required>
          <input
            id="membership-last-name"
            type="text"
            name="lastName"
            required
            value={values.lastName}
            onChange={(event) => update("lastName", event.target.value)}
            className={inputClass}
            placeholder="Apellidos"
            autoComplete="family-name"
          />
        </Field>

        <Field label="Email" htmlFor="membership-email" required>
          <input
            id="membership-email"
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

        <Field label="Teléfono" htmlFor="membership-phone" required>
          <input
            id="membership-phone"
            type="tel"
            name="phone"
            required
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            className={inputClass}
            placeholder="600 000 000"
            autoComplete="tel"
          />
        </Field>

        <Field label="Fecha de nacimiento" htmlFor="membership-birth-date" required>
          <input
            id="membership-birth-date"
            type="date"
            name="birthDate"
            required
            value={values.birthDate}
            onChange={(event) => update("birthDate", event.target.value)}
            className={inputClass}
          />
        </Field>

        <Field label="Categoría" htmlFor="membership-category" required>
          <select
            id="membership-category"
            name="category"
            required
            value={values.category}
            onChange={(event) => update("category", event.target.value)}
            className={inputClass}
          >
            <option value="Buggy 1/8">Buggy 1/8</option>
            <option value="Truggy 1/8">Truggy 1/8</option>
            <option value="Short course 1/10">Short course 1/10</option>
            <option value="E-buggy 1/8">E-buggy 1/8</option>
            <option value="Todavía no compito">Todavía no compito</option>
          </select>
        </Field>

        <Field label="Modalidad de cuota" htmlFor="membership-modality" required>
          <select
            id="membership-modality"
            name="modality"
            required
            value={values.modality}
            onChange={(event) => update("modality", event.target.value)}
            className={inputClass}
          >
            <option value="Cuota semestral">Cuota semestral — 60 €</option>
            <option value="Cuota anual">Cuota anual — 120 €</option>
            <option value="Pago por día">Pago por día — 10 €</option>
          </select>
        </Field>

        <Field label="Forma de pago preferida" htmlFor="membership-payment" required>
          <select
            id="membership-payment"
            name="payment"
            required
            value={values.payment}
            onChange={(event) => update("payment", event.target.value)}
            className={inputClass}
          >
            <option value="Transferencia">Transferencia</option>
            <option value="Domiciliación bancaria">Domiciliación bancaria</option>
            <option value="Efectivo en secretaría">Efectivo en secretaría</option>
          </select>
        </Field>
      </div>

      <Field label="Comentarios (opcional)" htmlFor="membership-notes">
        <textarea
          id="membership-notes"
          name="notes"
          rows={4}
          value={values.notes}
          onChange={(event) => update("notes", event.target.value)}
          className={inputClass}
          placeholder="Material que usas, dudas sobre el alta…"
        />
      </Field>

      <ConsentField
        id="membership-consent"
        checked={values.consent}
        onChange={(value) => update("consent", value)}
      >
        Acepto el reglamento interno y la{" "}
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
          Solicitud enviada. La junta te contactará para confirmar el alta.
        </p>
      ) : null}

      {status === "error" ? (
        <p
          role="alert"
          className="border border-accent/50 bg-accent/[0.08] px-4 py-3 text-sm text-accent-soft"
        >
          No se pudo enviar la solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.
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
          {submitting ? "Enviando…" : "Enviar solicitud"}
        </button>
        <a
          href={whatsappUrl("Hola, quiero hacerme socio.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center border border-line px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-dust transition-colors hover:border-dust hover:bg-surface-2"
        >
          WhatsApp
        </a>
      </div>
    </form>
  );
}

export default MembershipForm;
