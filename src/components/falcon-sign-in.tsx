import { useState } from "react";
import { authClient } from "@/lib/auth/client";
import { BrandMark, fieldClass } from "@/components/widgets";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function FalconSignIn() {
  const [register, setRegister] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="space-y-3.5 rounded-card border border-line bg-surface p-5"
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
      <BrandMark size="sm" />
      <h3 className="text-lg font-semibold tracking-tight text-ink">
        {register ? "Create your Falcon account" : "Sign in to Falcon"}
      </h3>
      {register && (
        <label className="block text-sm font-medium text-ink">
          Name
          <input className={cn(fieldClass, "mt-1.5")} name="name" required maxLength={80} autoComplete="name" />
        </label>
      )}
      <label className="block text-sm font-medium text-ink">
        Email
        <input className={cn(fieldClass, "mt-1.5")} type="email" name="email" required autoComplete="email" />
      </label>
      <label className="block text-sm font-medium text-ink">
        Password
        <input
          className={cn(fieldClass, "mt-1.5")}
          type="password"
          name="password"
          required
          minLength={8}
          maxLength={128}
          autoComplete={register ? "new-password" : "current-password"}
        />
      </label>
      <button
        disabled={busy}
        className="h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface disabled:opacity-50"
      >
        {register ? "Create account" : "Sign in"}
      </button>
      <button
        type="button"
        onClick={() => setRegister(!register)}
        className="text-sm font-medium text-navy"
      >
        {register ? "Already have an account? Sign in" : "New here? Create account"}
      </button>
    </form>
  );
}
