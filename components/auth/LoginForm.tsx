import { signInWithGoogle } from "@/actions/auth";
import GoogleButton from "@/components/auth/GoogleButton";

export default function LoginForm() {
  return (
    <form
      action={signInWithGoogle}
      className="flex w-full items-center justify-center"
    >
      <GoogleButton />
    </form>
  );
}
