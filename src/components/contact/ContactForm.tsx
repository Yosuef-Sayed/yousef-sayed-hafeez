"use client";

import { useEffect, useId, useMemo, useRef, useState, type ComponentType } from "react";
import Lottie from "@/components/motion/Lottie";
import { Icon } from "@/components/ui/Icon";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { gsap, reducedMotion } from "@/lib/motion";
import successAnim from "@/assets/animations/success.json";
import sendingAnim from "@/assets/animations/sending.json";

/* Web3Forms: browser-side submission (their free plan). The access key is public by design
   (see docs.web3forms.com FAQ); it only lets someone send mail to the owner's inbox. */
const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "").trim();
const HCAPTCHA_SITEKEY = process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY || "50b2fe65-b00b-4b9e-ad62-3ba471098be2"; // Web3Forms' shared free-plan key
const CAPTCHA_ON = process.env.NEXT_PUBLIC_CONTACT_CAPTCHA !== "off";

type Kind = "general" | "job" | "project" | "collab" | "sponsor" | "other";
type FieldKey = "name" | "email" | "message" | "company" | "position" | "jobLink" | "projectDesc" | "timeline" | "brand" | "proposal";
type Rule = { key: FieldKey; required: boolean; min?: number; type?: "email" | "url" | "textarea" };

const KINDS: Kind[] = ["general", "job", "project", "collab", "sponsor", "other"];
const EXTRA: Record<Kind, Rule[]> = {
  general: [],
  collab: [],
  other: [],
  job: [
    { key: "company", required: true, min: 2 },
    { key: "position", required: true, min: 2 },
    { key: "jobLink", required: false, type: "url" },
  ],
  project: [
    { key: "projectDesc", required: true, min: 20, type: "textarea" },
    { key: "timeline", required: false },
  ],
  sponsor: [
    { key: "brand", required: true, min: 2 },
    { key: "proposal", required: true, min: 20, type: "textarea" },
  ],
};
const messageRequired = (k: Kind) => k !== "project" && k !== "sponsor";

type Status = "idle" | "sending" | "success" | "error" | "unconfigured";

export default function ContactForm({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.contact.form;
  const uid = useId();
  const [kind, setKind] = useState<Kind | null>(null);
  const [values, setValues] = useState<Partial<Record<FieldKey, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [token, setToken] = useState("");
  const [captchaError, setCaptchaError] = useState(false);
  const [Captcha, setCaptcha] = useState<ComponentType<Record<string, unknown>> | null>(null);
  const lock = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const fieldsRef = useRef<HTMLFieldSetElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const captchaRef = useRef<{ resetCaptcha?: () => void } | null>(null);

  const rules: Rule[] = useMemo(
    () =>
      kind
        ? [
            { key: "name", required: true, min: 2 },
            { key: "email", required: true, type: "email" },
            ...EXTRA[kind],
            { key: "message", required: messageRequired(kind), min: messageRequired(kind) ? 10 : 0, type: "textarea" },
          ]
        : [],
    [kind],
  );

  const errorOf = (r: Rule): string | null => {
    const v = (values[r.key] ?? "").trim();
    if (!v) return r.required ? f.errors.required : null;
    if (r.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return f.errors.email;
    if (r.type === "url" && !/^https?:\/\/[^\s.]+\.[^\s]{2,}/i.test(v)) return f.errors.url;
    if (r.min && v.length < r.min) return f.errors.min.replace("{n}", String(r.min));
    return null;
  };
  const errors = Object.fromEntries(rules.map((r) => [r.key, errorOf(r)])) as Record<FieldKey, string | null>;
  const valid = rules.every((r) => !errors[r.key]);

  // lazy-load hCaptcha only once someone picks a topic
  useEffect(() => {
    if (!kind || !CAPTCHA_ON || Captcha) return;
    import("@hcaptcha/react-hcaptcha").then((m) => setCaptcha(() => m.default as unknown as ComponentType<Record<string, unknown>>));
  }, [kind, Captcha]);

  // reveal fields when a topic is chosen
  useEffect(() => {
    if (!kind || !fieldsRef.current || reducedMotion()) return;
    gsap.fromTo(fieldsRef.current.querySelectorAll(".field"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.05 });
  }, [kind]);

  useEffect(() => {
    if (status === "success" || status === "error" || status === "unconfigured") resultRef.current?.focus();
  }, [status]);

  const set = (k: FieldKey, v: string) => setValues((s) => ({ ...s, [k]: v }));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (lock.current) return;
    setSubmitted(true);
    if (!kind) return;
    if (!valid) {
      const first = rules.find((r) => errors[r.key]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first.key}"]`)?.focus();
      return;
    }
    if (!ACCESS_KEY) {
      setStatus("unconfigured");
      return;
    }
    if (CAPTCHA_ON && !token) {
      setCaptchaError(true);
      return;
    }
    lock.current = true;
    setStatus("sending");
    const form = new FormData(e.currentTarget);
    const typeLabel = dict.contact.form.types[kind];
    const payload: Record<string, string | boolean> = {
      access_key: ACCESS_KEY,
      subject: `Portfolio · ${typeLabel} · ${values.name?.trim()}`,
      from_name: "Yousef Sayed — Portfolio",
      inquiry_type: typeLabel,
      name: values.name!.trim(),
      email: values.email!.trim(),
      language: locale === "ar" ? "Arabic" : "English",
      page: typeof window !== "undefined" ? window.location.href : "",
      botcheck: form.get("botcheck") === "on",
    };
    for (const r of rules) {
      if (r.key === "name" || r.key === "email") continue;
      const v = values[r.key]?.trim();
      if (v) payload[r.key] = v;
    }
    if (token) payload["h-captcha-response"] = token;

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string; body?: { message?: string } };
      if (res.ok && json.success) {
        setStatus("success");
        setValues({});
        setTouched({});
        setSubmitted(false);
      } else {
        setServerMsg(json.body?.message ?? json.message ?? `HTTP ${res.status}`);
        setStatus("error");
      }
    } catch (err) {
      setServerMsg(err instanceof Error ? err.message : "Network error");
      setStatus("error");
    } finally {
      lock.current = false;
      setToken("");
      captchaRef.current?.resetCaptcha?.();
    }
  };

  const show = (k: FieldKey) => (touched[k] || submitted) && errors[k];

  const field = (r: Rule) => {
    const id = `${uid}-${r.key}`;
    const err = show(r.key);
    const label = f[r.key as keyof typeof f] as string;
    const ph = f.placeholders[r.key as keyof typeof f.placeholders];
    const common = {
      id,
      name: r.key,
      value: values[r.key] ?? "",
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(r.key, e.target.value),
      onBlur: () => setTouched((t) => ({ ...t, [r.key]: true })),
      placeholder: ph,
      required: r.required,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `${id}-err` : undefined,
      className:
        "peer w-full rounded-xl border bg-ink/40 px-4 py-3.5 text-fg placeholder:text-fg-faint outline-none transition-colors focus:border-amber focus:bg-ink/70 " +
        (err ? "border-err" : "border-[var(--line-strong)]"),
    };
    const ltr = r.type === "email" || r.type === "url";
    return (
      <div key={r.key} className={`field flex flex-col gap-2 ${r.type === "textarea" ? "sm:col-span-2" : ""}`}>
        <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium text-fg">
          <span>
            {label}
            {r.required ? <span className="text-amber" aria-hidden="true"> *</span> : null}
          </span>
          {!r.required ? <span className="text-xs text-fg-faint">{f.optional}</span> : null}
        </label>
        {r.type === "textarea" ? (
          <textarea {...common} rows={5} className={common.className + " resize-y"} />
        ) : (
          <input
            {...common}
            type={r.type === "email" ? "email" : r.type === "url" ? "url" : "text"}
            dir={ltr ? "ltr" : undefined}
            autoComplete={r.key === "name" ? "name" : r.key === "email" ? "email" : r.key === "company" || r.key === "brand" ? "organization" : r.key === "position" ? "organization-title" : "off"}
            inputMode={r.type === "email" ? "email" : r.type === "url" ? "url" : undefined}
            style={ltr && locale === "ar" ? { textAlign: "right" } : undefined}
          />
        )}
        {err ? (
          <p id={`${id}-err`} className="flex items-center gap-1.5 text-sm text-err">
            <span aria-hidden="true">●</span> {err}
          </p>
        ) : null}
      </div>
    );
  };

  if (status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} className="flex flex-col items-center gap-5 py-10 text-center outline-none" role="status">
        <Lottie data={successAnim} className="size-32" />
        <h3 className="text-2xl font-semibold">{f.successTitle}</h3>
        <p className="max-w-sm text-fg-muted">{f.successBody}</p>
        <button type="button" className="btn btn-ghost mt-2" onClick={() => { setStatus("idle"); setKind(null); }}>
          {f.another}
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="flex flex-col gap-8" aria-busy={status === "sending"}>
      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 flex items-center gap-3 text-lg font-semibold">
          <span className="grid size-7 place-items-center rounded-full bg-amber font-mono text-xs text-ink" dir="ltr">1</span>
          {f.step1}
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="radiogroup" aria-required="true">
          {KINDS.map((k) => (
            <label
              key={k}
              className={[
                "relative flex cursor-pointer items-center justify-center rounded-xl border px-3 py-3.5 text-center text-sm font-medium transition-all duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-amber",
                kind === k ? "border-amber bg-amber text-ink" : "border-[var(--line-strong)] text-fg hover:border-fg",
              ].join(" ")}
            >
              <input type="radio" name="inquiry" value={k} checked={kind === k} onChange={() => setKind(k)} className="sr-only" />
              {f.types[k]}
            </label>
          ))}
        </div>
        {submitted && !kind ? <p className="text-sm text-err">{f.errors.type}</p> : null}
      </fieldset>

      {kind ? (
        <fieldset ref={fieldsRef} className="flex flex-col gap-4">
          <legend className="mb-4 flex items-center gap-3 text-lg font-semibold">
            <span className="grid size-7 place-items-center rounded-full bg-amber font-mono text-xs text-ink" dir="ltr">2</span>
            {f.step2}
          </legend>
          <div className="grid gap-4 sm:grid-cols-2">{rules.map(field)}</div>

          {/* honeypot: hidden from people, tempting for bots (Web3Forms "botcheck") */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          {CAPTCHA_ON ? (
            <div className="field flex min-h-[80px] flex-col gap-2">
              {Captcha ? (
                <Captcha
                  ref={captchaRef}
                  sitekey={HCAPTCHA_SITEKEY}
                  theme="dark"
                  languageOverride={locale}
                  reCaptchaCompat={false}
                  onVerify={(t: string) => {
                    setToken(t);
                    setCaptchaError(false);
                  }}
                  onExpire={() => setToken("")}
                />
              ) : (
                <span className="h-[78px] w-[303px] animate-pulse rounded-md bg-white/5" />
              )}
              {captchaError ? <p className="text-sm text-err">{f.captcha}</p> : null}
            </div>
          ) : null}

          <div className="field flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" className="btn btn-primary h-14 justify-center px-7 disabled:opacity-60" disabled={status === "sending"} data-magnetic>
              {status === "sending" ? (
                <>
                  <Lottie data={sendingAnim} loop className="-my-2 size-10" />
                  {f.sending}
                </>
              ) : (
                <>
                  {f.send}
                  <Icon name="arrow" size={18} />
                </>
              )}
            </button>
          </div>
        </fieldset>
      ) : null}

      <div aria-live="assertive" className="contents">
        {status === "error" ? (
          <div ref={resultRef} tabIndex={-1} className="rounded-xl border border-err/50 bg-err/10 p-4 outline-none" role="alert">
            <p className="font-semibold text-fg">{f.errorTitle}</p>
            <p className="mt-1 text-sm text-fg-muted">{f.errorBody}</p>
            {serverMsg ? <p className="mt-2 font-mono text-xs text-fg-faint" dir="ltr">{serverMsg}</p> : null}
          </div>
        ) : null}
        {status === "unconfigured" ? (
          <div ref={resultRef} tabIndex={-1} className="rounded-xl border border-amber/50 bg-amber/10 p-4 outline-none" role="alert">
            <p className="text-sm text-fg">{f.notConfigured}</p>
          </div>
        ) : null}
      </div>

      <p className="flex gap-3 border-t border-[var(--line)] pt-5 text-xs leading-relaxed text-fg-faint">
        <Icon name="shield" size={16} className="mt-0.5 shrink-0" />
        {f.privacy}
      </p>
    </form>
  );
}
