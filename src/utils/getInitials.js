export function getInitials(name) {
  return name
    .replace(/^(Dr\.|Mr\.|Ms\.|Prof\.)\s*/, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}
