import { useState } from "react";
import { authClient } from "@/lib/auth/client";
import { fieldClass } from "@/components/widgets";
import { toast } from "sonner";

export function FalconSignIn() {
  const [register, setRegister] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="space-y-3 rounded-card border border-line bg-surface p-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setBusy(true);
        try {
          const email = String(data.get("email")),
            password = String(data.get("password"));
          const result = register
            ? await authClient.signUp.email({ email, password, name: String(data.get("name")) })
            : await authClient.signIn.email({ email, password });
          if (result.error) throw new Error(result.error.message);
          toast.success(register ? "Account created" : "Signed in");
        } catch (err) {
          toast.error(err instanceof Error ? err.message : "Sign-in failed");
        } finally {
          setBusy(false);
        }
      }}
    >
      <h3 className="font-extrabold">
        {register ? "Create your Falcon account" : "Sign in to Falcon"}
      </h3>
      {register && (
        <label className="block">
          Name
          <input className={fieldClass} name="name" required maxLength={80} autoComplete="name" />
        </label>
      )}
      <label className="block">
        Email
        <input className={fieldClass} type="email" name="email" required autoComplete="email" />
      </label>
      <label className="block">
        Password
        <input
          className={fieldClass}
          type="password"
          name="password"
          required
          minLength={8}
          maxLength={128}
          autoComplete={register ? "new-password" : "current-password"}
        />
      </label>
      <button disabled={busy} className="w-full rounded-control bg-navy p-3 font-bold text-white">
        {register ? "Create account" : "Sign in"}
      </button>
      <button
        type="button"
        onClick={() => setRegister(!register)}
        className="text-sm font-bold text-navy"
      >
        {register ? "Already have an account? Sign in" : "New here? Create account"}
      </button>
    </form>
  );
}
