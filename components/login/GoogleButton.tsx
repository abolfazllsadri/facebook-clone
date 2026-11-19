import GoogleLogo from "@/components/login/GoogleLogo";

export default function GoogleButton() {
  return (
    <button
      type="submit"
      className="bg-surface shadow-box flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-100"
    >
      <GoogleLogo />
      <span>Continue with Google</span>
    </button>
  );
}
