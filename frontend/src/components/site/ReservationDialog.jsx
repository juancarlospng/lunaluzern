import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLang } from "@/context/LangContext";
import { Send } from "lucide-react";

const CONTACT_EMAIL = "blueetherofficial@gmail.com";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  date: "",
  guests: "",
  message: "",
};

export const ReservationDialog = ({ children, testId = "reservation-dialog" }) => {
  const { t } = useLang();
  const [form, setForm] = useState(initialForm);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(t.reservation.emailSubject);
    const body = encodeURIComponent(
      [
        `${t.reservation.fields.name}: ${form.name}`,
        `${t.reservation.fields.email}: ${form.email}`,
        `${t.reservation.fields.phone}: ${form.phone}`,
        `${t.reservation.fields.date}: ${form.date}`,
        `${t.reservation.fields.guests}: ${form.guests}`,
        "",
        `${t.reservation.fields.message}:`,
        form.message || "-",
      ].join("\n")
    );

    const gmailComposeUrl = [
      "https://mail.google.com/mail/",
      `?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`,
      `&su=${subject}`,
      `&body=${body}`,
    ].join("");

    window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        data-testid={testId}
        className="max-h-[92svh] overflow-y-auto border-white/10 bg-[#070707]/95 p-0 text-white shadow-[0_30px_90px_-30px_rgba(255,0,127,0.55)] backdrop-blur-2xl sm:max-w-2xl"
      >
        <div className="border-b border-white/10 px-5 py-5 sm:px-8 sm:py-7">
          <DialogHeader>
            <span className="section-eyebrow">{t.reservation.eyebrow}</span>
            <DialogTitle className="font-display text-3xl uppercase tracking-tight text-white sm:text-5xl">
              {t.reservation.title}
            </DialogTitle>
            <DialogDescription className="max-w-xl pt-2 text-sm leading-relaxed text-white/65 sm:text-base">
              {t.reservation.desc}
            </DialogDescription>
          </DialogHeader>
        </div>

        <form className="grid gap-4 px-5 py-5 sm:px-8 sm:py-7" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <LunaField
              label={t.reservation.fields.name}
              value={form.name}
              onChange={updateField("name")}
              autoComplete="name"
              required
            />
            <LunaField
              label={t.reservation.fields.email}
              type="email"
              value={form.email}
              onChange={updateField("email")}
              autoComplete="email"
              required
            />
            <LunaField
              label={t.reservation.fields.phone}
              value={form.phone}
              onChange={updateField("phone")}
              autoComplete="tel"
            />
            <LunaField
              label={t.reservation.fields.date}
              type="date"
              value={form.date}
              onChange={updateField("date")}
              required
            />
            <LunaField
              label={t.reservation.fields.guests}
              type="number"
              min="1"
              value={form.guests}
              onChange={updateField("guests")}
              required
            />
          </div>

          <label className="grid gap-2">
            <span className="font-display text-[10px] uppercase tracking-[0.22em] text-white/55">
              {t.reservation.fields.message}
            </span>
            <textarea
              value={form.message}
              onChange={updateField("message")}
              rows={4}
              className="min-h-28 resize-y rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-luna-gold/60"
              placeholder={t.reservation.messagePlaceholder}
            />
          </label>

          <p className="text-xs leading-relaxed text-white/45">{t.reservation.note}</p>

          <button type="submit" className="btn-gold mt-2 w-full justify-center sm:w-fit">
            <Send className="h-3.5 w-3.5" />
            {t.reservation.submit}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const LunaField = ({ label, type = "text", ...props }) => (
  <label className="grid gap-2">
    <span className="font-display text-[10px] uppercase tracking-[0.22em] text-white/55">
      {label}
    </span>
    <input
      type={type}
      className="h-12 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-luna-gold/60"
      {...props}
    />
  </label>
);
