import { coverGradient } from "@/lib/utils";

/** Decorative cover; its colors come from the user's id */
export default function ProfileCover({ seed }: { seed: string }) {
  return (
    <div
      className="relative h-32 overflow-hidden rounded-t-xl @xl:h-44 @2xl:h-48"
      style={{ background: coverGradient(seed) }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div
        aria-hidden
        className="absolute -top-16 -right-10 h-56 w-56 rounded-full bg-white/25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-20 left-1/4 h-48 w-48 rounded-full bg-black/10 blur-3xl"
      />
    </div>
  );
}
