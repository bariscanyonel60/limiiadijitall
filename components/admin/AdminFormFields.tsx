import Image from "next/image";
import type { ReactNode } from "react";
import { isRemoteImageUrl } from "@/lib/image";

export const inputClass =
  "rounded-2xl border border-limia-dark/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-primary";

export const textareaClass =
  "min-h-28 rounded-2xl border border-limia-dark/10 bg-white px-4 py-3 text-sm leading-6 outline-none transition-all duration-300 focus:border-primary";

export const cardClass =
  "scroll-mt-28 rounded-4xl border border-limia-dark/10 bg-white p-6 shadow-[0_18px_60px_rgba(63,64,63,0.08)]";

export function Field({
  label,
  name,
  defaultValue,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue: string | number;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-limia-dark">
      {label}
      <input name={name} type={type} defaultValue={defaultValue} className={inputClass} />
    </label>
  );
}

export function TextArea({
  label,
  name,
  defaultValue,
}: {
  label: string;
  name: string;
  defaultValue: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-limia-dark">
      {label}
      <textarea name={name} defaultValue={defaultValue} className={textareaClass} />
    </label>
  );
}

export function SelectField({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue: string;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-limia-dark">
      {label}
      <select name={name} defaultValue={defaultValue} className={inputClass}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ActiveField({ defaultChecked = true }: { defaultChecked?: boolean }) {
  return (
    <label className="inline-flex items-center gap-2 text-sm font-bold text-limia-dark/70">
      <input name="isActive" type="checkbox" defaultChecked={defaultChecked} />
      Yayında
    </label>
  );
}

export function SaveButton({ label = "Kaydet" }: { label?: string }) {
  return (
    <button
      type="submit"
      className="rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-soft-orange transition-all duration-300 hover:-translate-y-0.5 hover:bg-limia-dark"
    >
      {label}
    </button>
  );
}

export function DeleteButton({
  label = "Sil",
  formAction,
}: {
  label?: string;
  formAction?: (formData: FormData) => void | Promise<void>;
}) {
  return (
    <button
      type="submit"
      formAction={formAction}
      className="rounded-full border border-red-200 bg-red-50 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-red-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-600 hover:text-white"
    >
      {label}
    </button>
  );
}

export function ImageUploadFields({
  imageUrl,
  imagePublicId,
  previewClassName = "h-48 w-full object-cover",
  hint,
}: {
  imageUrl: string;
  imagePublicId?: string | null;
  previewClassName?: string;
  hint?: string;
}) {
  return (
    <div className="grid gap-4">
      <input type="hidden" name="currentImageUrl" value={imageUrl} />
      <input type="hidden" name="currentImagePublicId" value={imagePublicId ?? ""} />
      <div className="overflow-hidden rounded-2xl border border-limia-dark/10 bg-limia-light">
        {imageUrl.trim() ? (
          <div className="relative h-48 w-full">
            <Image
              src={imageUrl}
              alt=""
              fill
              sizes="800px"
              className="object-cover"
              unoptimized={!imageUrl.startsWith("/") && !isRemoteImageUrl(imageUrl)}
            />
          </div>
        ) : (
          <div className={`flex items-center justify-center bg-limia-light text-sm text-limia-dark/45 ${previewClassName}`}>
            Görsel yok
          </div>
        )}
      </div>
      {hint ? <p className="text-xs leading-5 text-limia-dark/50">{hint}</p> : null}
      <Field label="Görsel URL" name="imageUrl" defaultValue={imageUrl} />
      <label className="grid gap-2 text-sm font-bold text-limia-dark">
        Yeni Görsel Yükle
        <input
          name="imageFile"
          type="file"
          accept="image/*"
          className="rounded-2xl border border-dashed border-limia-dark/20 bg-white px-4 py-3 text-sm font-normal"
        />
      </label>
      {imagePublicId ? (
        <p className="text-xs leading-5 text-limia-dark/50">Cloudinary ID: {imagePublicId}</p>
      ) : null}
    </div>
  );
}

export function SectionBlock({
  id,
  title,
  description,
  children,
  action,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section id={id} className={`${cardClass} mt-6`}>
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          {description ? (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-limia-dark/60">{description}</p>
          ) : null}
        </div>
        {action}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export const statIconOptions = [
  { value: "users", label: "Kullanıcılar" },
  { value: "play", label: "Video" },
  { value: "camera", label: "Kamera" },
  { value: "smile", label: "Mutluluk" },
];

export const serviceIconOptions = [
  { value: "megaphone", label: "Megafon" },
  { value: "clapperboard", label: "Klapa" },
  { value: "palette", label: "Palet" },
  { value: "user", label: "Kullanıcı" },
  { value: "globe", label: "Web" },
  { value: "book", label: "Kitap" },
];
