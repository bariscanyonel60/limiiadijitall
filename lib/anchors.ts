export function toServiceAnchor(value: string) {
  return `service-${value
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c")
    .replaceAll(/[^\w\s-]/g, "")
    .replaceAll(" ", "-")}`;
}
