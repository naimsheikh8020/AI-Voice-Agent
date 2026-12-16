import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/firebase";
import AuthError from "./AuthError";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-5 shrink-0" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 24.5c0-1.4-.1-2.9-.4-4.3H24v8.2h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.9 6-15.2Z"
      />
      <path
        fill="#FF3D00"
        d="M24 44c5.5 0 10.2-1.8 13.6-4.9l-6.7-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.7v5.3A20.5 20.5 0 0 0 24 44Z"
      />
      <path
        fill="#4CAF50"
        d="M12.6 27.5a12.2 12.2 0 0 1 0-7v-5.3H5.7a20.4 20.4 0 0 0 0 17.6l6.9-5.3Z"
      />
      <path
        fill="#1976D2"
        d="M24 12.1c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 5.9 29.5 4 24 4A20.5 20.5 0 0 0 5.7 15.2l6.9 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z"
      />
    </svg>
  );
}

export default function GoogleLoginButton() {
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setIsPending(true);
    setErrorMessage(null);

    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Google login successful:", result.user);
      console.log({
        name: result.user.displayName,
        email: result.user.email,
        photo: result.user.photoURL,
        uid: result.user.uid,
      });
    } catch (error) {
      console.error("Google login failed:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Google sign-in failed. Please try again."
      );
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={isPending}
        aria-busy={isPending}
        className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-700 py-3 transition duration-300 hover:border-pink-500 hover:bg-slate-900 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <GoogleIcon />
        <span className="text-sm font-medium">
          {isPending ? "Connecting to Google..." : "Continue with Google"}
        </span>
      </button>
      <AuthError message={errorMessage} />
    </>
  );
}
