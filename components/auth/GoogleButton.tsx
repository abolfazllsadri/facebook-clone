import GoogleLogo from "@/components/auth/GoogleLogo";

export default function GoogleButton() {
  return (
    <button
      type="submit"
      className="bg-surface flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-900 shadow-2xs transition-all hover:bg-gray-50 active:scale-[0.99]"
    >
      <GoogleLogo />
      <span>Continue with Google</span>
    </button>
  );
}
