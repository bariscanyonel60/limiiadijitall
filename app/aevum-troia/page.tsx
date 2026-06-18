import { AevumTroiaClient } from "@/components/aevum-troia/AevumTroiaClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aevum Troia | 3D Sanal Tur",
  description:
    "Aevum Troia gayrimenkul projesi için sinematik, scroll ile kontrol edilen 3D ev tanıtımı.",
};

export default function AevumTroiaPage() {
  return <AevumTroiaClient />;
}
