"use client";

import { X } from "lucide-react";
import { useCallback, useEffect, useId, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";

type ContactFormModalProps = {
  isOpen: boolean;
  onClose: () => void;
  whatsappUrl?: string;
  email?: string;
};

type FormState = {
  fullName: string;
  email: string;
  message: string;
  subject: string;
  phone: string;
};

const initialFormState: FormState = {
  fullName: "",
  email: "",
  message: "",
  subject: "",
  phone: "",
};

export function ContactFormModal({
  isOpen,
  onClose,
  whatsappUrl = "https://wa.me/905426400603",
  email = "destek@limiadijital.com",
}: ContactFormModalProps) {
  const titleId = useId();
  const [form, setForm] = useState<FormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  const resetForm = useCallback(() => {
    setIsSent(false);
    setIsSubmitting(false);
    setForm(initialFormState);
  }, []);

  const handleClose = useCallback(() => {
    resetForm();
    onClose();
  }, [onClose, resetForm]);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen || !portalRoot) return null;

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const whatsappMessage = [
      "Merhaba Limia Dijital,",
      "",
      `Ad Soyad: ${form.fullName}`,
      `E-posta: ${form.email}`,
      `Telefon: ${form.phone || "-"}`,
      `Konu: ${form.subject || "-"}`,
      "",
      "Mesaj:",
      form.message,
    ].join("\n");

    const mailtoBody = encodeURIComponent(whatsappMessage);
    const mailtoSubject = encodeURIComponent(
      form.subject || "Limia Dijital Teklif Talebi",
    );

    if (whatsappUrl) {
      const url = new URL(whatsappUrl);
      url.searchParams.set("text", whatsappMessage);
      window.open(url.toString(), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    }

    setIsSubmitting(false);
    setIsSent(true);

    window.setTimeout(() => {
      handleClose();
    }, 900);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
        aria-label="Formu kapat"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-[42rem]">
        <button
          type="button"
          onClick={handleClose}
          className="absolute -right-1 -top-1 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#1e2f5f] text-white shadow-lg transition-transform duration-200 hover:scale-105 sm:-right-3 sm:-top-3"
          aria-label="Kapat"
        >
          <X size={18} />
        </button>

        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="relative max-h-[90vh] overflow-y-auto rounded-2xl bg-white px-6 py-8 shadow-[0_30px_80px_rgba(15,23,42,0.22)] sm:px-10 sm:py-10"
        >
          <div className="text-center">
            <span className="inline-flex rounded-full border border-limia-dark/10 bg-limia-light px-4 py-1.5 text-xs font-medium text-limia-dark/70">
              Sorularınız için buradayız.
            </span>
            <h2
              id={titleId}
              className="mt-5 text-3xl font-bold tracking-tight text-limia-dark sm:text-4xl"
            >
              Bize Ulaşın
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-limia-dark/65 sm:text-base">
              Hizmetlerimizle ilgili merak ettiklerinizi yanıtlamaktan memnuniyet
              duyarız. Formu doldurun, ekibimiz en kısa sürede size ulaşsın.
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-3 inline-block text-sm font-semibold text-primary transition-colors hover:text-limia-dark"
            >
              {email}
            </a>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-limia-dark/80">
                Ad Soyad
                <input
                  type="text"
                  name="fullName"
                  required
                  value={form.fullName}
                  onChange={(event) => updateField("fullName", event.target.value)}
                  placeholder="Adınız Soyadınız"
                  className="contact-field"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-limia-dark/80">
                Email*
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="Email Adresiniz"
                  className="contact-field"
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-semibold text-limia-dark/80">
              Mesajınız
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Bize İletmek İstediğiniz Her Şeyi Buraya Yazabilirsiniz"
                className="contact-field resize-none"
              />
            </label>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-limia-dark/80">
                Konu
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={(event) => updateField("subject", event.target.value)}
                  placeholder="Konu Başlığını Belirtin"
                  className="contact-field"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-limia-dark/80">
                Telefon
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="Telefon Numaranız"
                  className="contact-field"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isSent}
              className="w-full rounded-xl bg-[#1e2f5f] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#162347] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSent ? "Yönlendiriliyor..." : isSubmitting ? "Gönderiliyor..." : "Hemen Gönder"}
            </button>
          </form>
        </div>
      </div>
    </div>,
    portalRoot,
  );
}
