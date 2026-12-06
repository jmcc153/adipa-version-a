"use client";

import { type SubmitEvent, useState, type ChangeEvent } from "react";
import { z } from "zod";
import { Button } from "@/app/ui/button";
import { Input, Textarea } from "@/app/ui/inputs";
import { Check, Mail, MapPin, Phone } from "@/app/ui/icons";

interface InputField {
  id: keyof ContactForm;
  label: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
}

const contactSchema = z.object({
  nome: z.string().trim().min(2, "Inserisci almeno 2 caratteri."),
  email: z
    .string()
    .trim()
    .min(1, "Inserisci la tua email.")
    .email("Inserisci un indirizzo email valido."),
  messaggio: z
    .string()
    .trim()
    .min(10, "Il messaggio deve contenere almeno 10 caratteri."),
});

type ContactForm = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof ContactForm, string>>;

const inputs: InputField[] = [
  { id: "nome", label: "Nome", type: "text", placeholder: "Mario Rossi" },
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "mario.rossi@example.com",
  },
  {
    id: "messaggio",
    label: "Messaggio",
    type: "textarea",
    placeholder: "Scrivi il tuo messaggio qui...",
  },
];

const initialValues: ContactForm = { nome: "", email: "", messaggio: "" };

export function ContactSection() {
  const [values, setValues] = useState<ContactForm>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange =
    (field: keyof ContactForm) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [field]: value }));
      // Clear an existing error while typing; re-validate on blur.
      setErrors((current) =>
        current[field] ? { ...current, [field]: undefined } : current,
      );
    };

  const handleBlur =
    (field: keyof ContactForm) => () => {
      const result = contactSchema.shape[field].safeParse(values[field]);
      setErrors((current) => ({
        ...current,
        [field]: result.success ? undefined : result.error.issues[0].message,
      }));
    };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]) as keyof ContactForm;
        if (
          (key === "nome" || key === "email" || key === "messaggio") &&
          !fieldErrors[key]
        ) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contatti" className="py-16">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-3xl font-semibold text-ink">Contatti</h2>
          <p className="mt-2 max-w-md text-sm text-ink/70">
            Hai domande su un test, un corso o una licenza d&apos;uso? Scrivici
            e ti risponderemo il prima possibile.
          </p>

          <ul className="mt-8 space-y-4 text-sm text-ink/80">
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
              info@giuntipsy.com
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
              +39 055 623671
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
              Via Fra&apos; Paolo Sarpi 7/A, Firenze
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="relative">
            <form
              noValidate
              onSubmit={handleSubmit}
              className={submitted ? "invisible" : ""}
              aria-hidden={submitted}
              inert={submitted}
            >
              <div className="flex flex-col gap-5">
                {inputs.map((input) => (
                  <div key={input.id} className="flex flex-col gap-1.5">
                    <label
                      htmlFor={input.id}
                      className="text-sm font-semibold text-ink"
                    >
                      {input.label}
                      <span aria-hidden="true" className="text-red-600">
                        {" "}
                        *
                      </span>
                      <span className="sr-only"> (obbligatorio)</span>
                    </label>
                    {input.type === "textarea" ? (
                      <Textarea
                        id={input.id}
                        name={input.id}
                        rows={5}
                        required
                        aria-required="true"
                        value={values[input.id]}
                        onChange={handleChange(input.id)}
                        onBlur={handleBlur(input.id)}
                        aria-invalid={Boolean(errors[input.id])}
                        aria-describedby={
                          errors[input.id] ? `${input.id}-error` : undefined
                        }
                        placeholder={input.placeholder}
                      />
                    ) : (
                      <Input
                        id={input.id}
                        name={input.id}
                        type={input.type}
                        required
                        aria-required="true"
                        value={values[input.id]}
                        onChange={handleChange(input.id)}
                        onBlur={handleBlur(input.id)}
                        aria-invalid={Boolean(errors[input.id])}
                        aria-describedby={
                          errors[input.id] ? `${input.id}-error` : undefined
                        }
                        placeholder={input.placeholder}
                      />
                    )}
                    {errors[input.id] && (
                      <p
                        id={`${input.id}-error`}
                        role="alert"
                        className="text-xs font-medium text-red-600"
                      >
                        {errors[input.id]}
                      </p>
                    )}
                  </div>
                ))}

                <Button type="submit" className="self-start">
                  Invia messaggio
                </Button>
              </div>
            </form>

            {submitted && (
              <div
                role="status"
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl text-center font-bold text-ink">
                    Messaggio inviato!
                  </h3>
                  <p className="mt-1 text-sm text-center text-ink/70">
                    Grazie per averci contattato. Ti risponderemo a breve.
                  </p>
                </div>
                <Button type="button" variant="outline" onClick={handleReset}>
                  Invia un altro messaggio
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
