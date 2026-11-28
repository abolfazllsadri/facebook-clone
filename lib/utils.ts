export function formatFullDate(createdAt: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(createdAt));
}

/** Google avatar URLs end with =s96-c (96 px). Ask for a bigger copy when needed */
export function sizedAvatar(url: string, size: number) {
  return url.replace(/=s\d+(-c)?$/, `=s${size}-c`);
}

/** Stable ref callback: focuses a text field and puts the caret after the text */
export function focusAtEnd(
  element: HTMLInputElement | HTMLTextAreaElement | null,
) {
  if (!element) return;

  element.focus();
  element.setSelectionRange(element.value.length, element.value.length);
  // Long text: show the caret
  element.scrollTop = element.scrollHeight;
}

/** Link to a user's profile; falls back to the own-profile redirect */
export function profileHref(id?: string | null) {
  return id ? `/profile/${id}` : "/profile";
}

/** A stable color pair from the user's id, so every profile gets its own cover */
export function coverGradient(seed: string) {
  let hue = 0;

  for (const char of seed) hue = (hue * 31 + char.charCodeAt(0)) % 360;

  return `linear-gradient(135deg, hsl(${hue} 85% 58%), hsl(${(hue + 55) % 360} 80% 52%))`;
}
