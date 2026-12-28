import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { btn } from "./ui";
import { CONTACT, STATES } from "@/lib/data";
import { sendEnquiry } from "@/lib/enquiry.functions";
import { fill, useI18n } from "@/lib/i18n";
import type { Dict } from "@/lib/i18n/en";

const makeSchema = (f: Dict["form"]) =>
  z.object({
    name: z.string().trim().min(2, f.eName).max(100, f.eName),
    email: z.string().trim().email(f.eEmail).max(255, f.eEmail),
    phone: z.string().trim().regex(/^[+\d\s()-]{7,20}$/, f.ePhone),
    service: z.string().min(1, f.eService),
    location: z.string().max(100).optional(),
    message: z.string().trim().min(10, f.eMessage).max(1000),
  });

export type Service = keyof Dict["services"];

const field = "mt-1 w-full border-b border-ink/30 bg-transparent py-3 text-foreground outline-hidden transition focus:border-ink focus-visible:ring-2 focus-visible:ring-ring";
const labelCls = "text-sm font-semibold text-ink";

export function EnquiryForm({ defaultMessage = "", defaultService = "" }: { defaultMessage?: string; defaultService?: Service | "" }) {
  const { t, lang } = useI18n();
  const f = t.form;
  const send = useServerFn(sendEnquiry);
  const inFlight = useRef(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;
    setFailed(false);
    const values = Object.fromEntries(new FormData(e.currentTarget));
    const r = makeSchema(f).safeParse(values);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[String(i.path[0])] ??= i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    inFlight.current = true;
    setSending(true);
    try {
      const { ok } = await send({
        data: { ...r.data, trap: String(values["extra"] ?? ""), page: window.location.pathname, language: lang },
      });
      if (ok) setDone(true);
      else setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  if (done)
    return (
      <div className="flex flex-col items-start gap-4 bg-card p-10 shadow-elegant" role="status">
        <CheckCircle2 className="text-gold" size={40} />
        <h3 className="text-3xl text-ink">{f.done}</h3>
        <p className="text-muted-foreground">{f.doneText}</p>
        <button className={btn({ variant: "outline", size: "sm" })} onClick={() => setDone(false)}>{f.again}</button>
      </div>
    );

  const err = (k: string) => (errors[k] ? <span className="mt-1 block text-sm text-destructive">{errors[k]}</span> : null);
  return (
    <form onSubmit={submit} noValidate className="grid gap-6 bg-card p-6 text-start shadow-elegant sm:p-8 md:grid-cols-2 md:p-10">
      <label className="block"><span className={labelCls}>{f.name}</span><input name="name" className={field} autoComplete="name" />{err("name")}</label>
      <label className="block"><span className={labelCls}>{f.email}</span><input name="email" type="email" className={field} autoComplete="email" />{err("email")}</label>
      <label className="block"><span className={labelCls}>{f.phone}</span><input name="phone" type="tel" className={field} autoComplete="tel" />{err("phone")}</label>
      <label className="block"><span className={labelCls}>{f.service}</span>
        <select name="service" defaultValue={defaultService} className={field}>
          <option value="">{f.choose}</option>
          {Object.entries(t.services).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}
        </select>{err("service")}</label>
      <label className="block md:col-span-2"><span className={labelCls}>{f.location}</span>
        <input name="location" list="locs" className={field} /><datalist id="locs">{STATES.flatMap((s) => s.cities.map((c) => `${c}, ${s.state}`)).map((l) => <option key={l} value={l} />)}</datalist></label>
      <label className="block md:col-span-2"><span className={labelCls}>{f.message}</span><textarea name="message" rows={5} defaultValue={defaultMessage} className={field} />{err("message")}</label>
      <input name="extra" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="md:col-span-2">
        <button type="submit" disabled={sending} className={btn({ variant: "navy", className: "disabled:opacity-60" })}>{sending ? f.sending : f.submit}</button>
        {failed && <p role="alert" className="mt-4 text-sm text-destructive">{fill(f.eSend, { email: CONTACT.email })}</p>}
      </div>
    </form>
  );
}
