import { useState } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { btn } from "./ui";
import { LOCATIONS } from "@/lib/data";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z.string().trim().regex(/^[+\d\s()-]{7,20}$/, "Please enter a valid phone number"),
  service: z.string().min(1, "Please choose a service"),
  location: z.string().max(100).optional(),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(1000),
});

export const SERVICES = ["Property Sales", "Property Rentals", "Property Management", "Real Estate Investment", "Land Acquisition", "Commercial Real Estate", "Sell / List a Property"];

const field = "w-full border-b border-input bg-transparent py-3 text-foreground outline-none transition focus:border-gold placeholder:text-muted-foreground";

export function EnquiryForm({ defaultMessage = "", defaultService = "" }: { defaultMessage?: string; defaultService?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = schema.safeParse(data);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setDone(true);
  }

  if (done)
    return (
      <div className="flex flex-col items-start gap-4 bg-card p-10 shadow-elegant" role="status">
        <CheckCircle2 className="text-gold" size={40} />
        <h3 className="text-3xl text-navy">Thank you for your enquiry.</h3>
        <p className="text-muted-foreground">A member of our team will be in touch shortly.</p>
        <button className={btn({ variant: "outline", size: "sm" })} onClick={() => setDone(false)}>Send another enquiry</button>
      </div>
    );

  const Err = ({ k }: { k: string }) => (errors[k] ? <p className="mt-1 text-xs text-destructive">{errors[k]}</p> : null);
  return (
    <form onSubmit={submit} noValidate className="grid gap-6 bg-card p-8 shadow-elegant md:grid-cols-2 md:p-10">
      <label className="block"><span className="eyebrow">Full Name</span><input name="name" className={field} autoComplete="name" /><Err k="name" /></label>
      <label className="block"><span className="eyebrow">Email Address</span><input name="email" type="email" className={field} autoComplete="email" /><Err k="email" /></label>
      <label className="block"><span className="eyebrow">Phone Number</span><input name="phone" type="tel" className={field} autoComplete="tel" /><Err k="phone" /></label>
      <label className="block"><span className="eyebrow">Service Interested In</span>
        <select name="service" defaultValue={defaultService} className={field}>
          <option value="">Select a service</option>
          {SERVICES.map((s) => <option key={s}>{s}</option>)}
        </select><Err k="service" /></label>
      <label className="block md:col-span-2"><span className="eyebrow">Preferred Location</span>
        <input name="location" list="locs" className={field} /><datalist id="locs">{LOCATIONS.map((l) => <option key={l} value={l} />)}</datalist></label>
      <label className="block md:col-span-2"><span className="eyebrow">Message</span><textarea name="message" rows={4} defaultValue={defaultMessage} className={field} /><Err k="message" /></label>
      <div className="md:col-span-2"><button type="submit" className={btn()}>Send Enquiry</button></div>
    </form>
  );
}
