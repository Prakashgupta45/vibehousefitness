import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, LoaderCircle, MessageCircle, Send } from "lucide-react";
import { formatINR, plans, whatsappLink, type PlanId } from "../data/site";
import { Button } from "./ui/Button";

export type Prefill = { plan?: PlanId; message?: string; nonce: number };

type Values = { name: string; phone: string; plan: "" | PlanId | "unsure"; message: string };
type Field = keyof Values;

const empty: Values = { name: "", phone: "", plan: "", message: "" };
const MAX_MESSAGE = 500;

function validate(v: Values): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  const name = v.name.trim();
  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2 || !/^[\p{L}\p{M} .'-]+$/u.test(name)) errors.name = "Use at least 2 letters, without numbers.";

  const phone = v.phone.replace(/[\s()-]/g, "");
  if (!phone) errors.phone = "Please enter your phone number.";
  else if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(phone)) errors.phone = "Enter a valid 10-digit Indian mobile number.";

  if (!v.plan) errors.plan = "Choose a membership option.";
  if (v.message.length > MAX_MESSAGE) errors.message = `Keep your message under ${MAX_MESSAGE} characters.`;
  return errors;
}

const planLabel = (plan: Values["plan"]) => plans.find((p) => p.id === plan)?.name ?? "Not sure yet";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-2 text-sm text-[#ff8a73]">
      <CircleAlert aria-hidden className="size-4 shrink-0" />
      {message}
    </p>
  );
}

export function EnquiryForm({ prefill }: { prefill: Prefill }) {
  const [values, setValues] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const errors = validate(values);

  useEffect(() => {
    if (!prefill.nonce) return;
    window.clearTimeout(timer.current);
    setStatus("idle");
    setValues((v) => ({ ...v, plan: prefill.plan ?? v.plan, message: prefill.message ?? v.message }));
  }, [prefill]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const set = (field: Field) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));
  const blur = (field: Field) => () => setTouched((t) => ({ ...t, [field]: true }));
  // Only flag a field on blur once something has been typed, or after a submit attempt.
  const shown = (field: Field) => (touched[field] ? errors[field] : undefined);
  const blurIfFilled = (field: Field) => () => values[field] && blur(field)();

  const a11y = (field: Field) => ({
    id: `enquiry-${field}`,
    name: field,
    value: values[field],
    onChange: set(field),
    onBlur: blurIfFilled(field),
    "aria-invalid": !!shown(field),
    "aria-describedby": shown(field) ? `enquiry-${field}-error` : undefined,
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setTouched({ name: true, phone: true, plan: true, message: true });
    const firstInvalid = (["name", "phone", "plan", "message"] as Field[]).find((f) => errors[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("sending");
    // Frontend-only demo: simulate a network request. Nothing is transmitted.
    timer.current = window.setTimeout(() => setStatus("sent"), 1200);
  };

  const reset = () => {
    setValues(empty);
    setTouched({});
    setStatus("idle");
  };

  const summary = `Hi VIBEHOUSE FITNESS, I'm ${values.name.trim()} (${values.phone.trim()}). Membership interest: ${planLabel(values.plan)}.${
    values.message.trim() ? ` ${values.message.trim()}` : ""
  }`;

  return (
    <div className="relative h-full border border-bone/12 bg-coal p-5 pt-7 sm:p-8 xl:p-10">
      <span aria-hidden className="absolute left-0 top-0 h-1 w-24 bg-ember" />
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            ref={successRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onAnimationComplete={() => successRef.current?.focus({ preventScroll: true })}
            role="status"
            tabIndex={-1}
            className="flex h-full min-h-[26rem] flex-col justify-center outline-none md:min-h-[30rem]"
          >
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }} className="w-fit">
              <CircleCheck aria-hidden className="size-16 text-ember" strokeWidth={1.4} />
            </motion.div>
            <h3 className="display mt-6 break-words text-4xl sm:text-5xl">You're in the zone, {values.name.trim().split(" ")[0]}.</h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ash">
              <strong className="text-bone">Demo confirmation:</strong> your details passed validation, but nothing has been sent
              or stored. To reach the gym now, send this enquiry on WhatsApp.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-bone/10 py-5 text-sm">
              <div>
                <dt className="eyebrow text-ash">Phone</dt>
                <dd className="mt-1 font-bold">{values.phone}</dd>
              </div>
              <div>
                <dt className="eyebrow text-ash">Membership</dt>
                <dd className="mt-1 font-bold">{planLabel(values.plan)}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={whatsappLink(summary)} target="_blank" rel="noreferrer" icon={MessageCircle}>
                Send on WhatsApp
              </Button>
              <Button variant="outline" onClick={reset}>
                New Enquiry
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-labelledby="enquiry-title"
            // Desktop: the message box grows so the card has no empty space beside the map.
            className="lg:flex lg:h-full lg:flex-col"
          >
            <h3 id="enquiry-title" className="display text-4xl md:text-5xl">
              Send an enquiry
            </h3>
            <p className="mt-2 text-sm text-ash">Fields marked * are required.</p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 md:mt-8 md:gap-7 lg:flex-1 lg:grid-rows-[auto_auto_1fr]">
              <div>
                <label htmlFor="enquiry-name" className="eyebrow text-ash">
                  Name *
                </label>
                <input {...a11y("name")} required autoComplete="name" placeholder="Your full name" className="field" />
                <FieldError id="enquiry-name-error" message={shown("name")} />
              </div>
              <div>
                <label htmlFor="enquiry-phone" className="eyebrow text-ash">
                  Phone *
                </label>
                <input
                  {...a11y("phone")}
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  className="field"
                />
                <FieldError id="enquiry-phone-error" message={shown("phone")} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="enquiry-plan" className="eyebrow text-ash">
                  Preferred membership *
                </label>
                <select {...a11y("plan")} required className="field">
                  <option value="">Select an option</option>
                  {plans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({formatINR(p.price)}, demo price)
                    </option>
                  ))}
                  <option value="unsure">Not sure yet, help me choose</option>
                </select>
                <FieldError id="enquiry-plan-error" message={shown("plan")} />
              </div>
              <div className="sm:col-span-2 lg:flex lg:flex-col">
                <label htmlFor="enquiry-message" className="eyebrow flex justify-between gap-4 text-ash">
                  <span>Message (optional)</span>
                  <span aria-hidden className="tabular-nums tracking-normal">
                    {values.message.length}/{MAX_MESSAGE}
                  </span>
                </label>
                <textarea
                  {...a11y("message")}
                  rows={3}
                  maxLength={MAX_MESSAGE}
                  placeholder="Tell us your goal or preferred training time"
                  className="field resize-y lg:flex-1 lg:resize-none"
                />
                <FieldError id="enquiry-message-error" message={shown("message")} />
              </div>
            </div>

            <Button
              type="submit"
              disabled={status === "sending"}
              aria-busy={status === "sending"}
              icon={status === "sending" ? null : Send}
              className="mt-7 w-full md:mt-9"
            >
              {status === "sending" ? (
                <span className="flex items-center gap-3">
                  <LoaderCircle aria-hidden className="size-4 animate-spin" /> Sending
                </span>
              ) : (
                "Send Enquiry"
              )}
            </Button>
            <p className="mt-4 text-xs text-ash">Demo form: your details stay in this browser and are not transmitted.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
