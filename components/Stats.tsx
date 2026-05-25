import { Camera, Play, Smile, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Stat = {
  value: string;
  label: string;
  Icon: LucideIcon;
};

const stats: Stat[] = [
  { value: "200+", label: "Mutlu Marka", Icon: Users },
  { value: "500+", label: "Video Projesi", Icon: Play },
  { value: "1000+", label: "Çekim Projesi", Icon: Camera },
  { value: "5+", label: "Yıllık Tecrübe", Icon: Smile },
];

export function Stats() {
  return (
    <section className="section-padding bg-white py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 rounded-[2rem] border border-limia-dark/10 bg-white p-4 shadow-[0_24px_80px_rgba(63,64,63,0.08)] sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ value, label, Icon }) => (
          <div
            key={label}
            className="group flex items-center gap-5 rounded-[1.5rem] bg-limia-light/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-soft-orange"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
              <Icon size={24} />
            </span>
            <div>
              <p className="text-3xl font-bold text-limia-dark">{value}</p>
              <p className="mt-1 text-sm font-bold text-limia-dark/60">
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
