import { signInWithGoogle } from "@/lib/actions/auth";
import GoogleButton from "@/components/auth/GoogleButton";

export default function LoginForm() {
  return (
    <form
      action={signInWithGoogle}
      className="flex items-center justify-center"
    >
      <GoogleButton />
    </form>
  );
}
