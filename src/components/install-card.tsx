import { useEffect, useState } from "react";
import { toast } from "sonner";
import { press } from "@/components/widgets";
import { cn } from "@/lib/utils";

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function standalone() {
  const nav = navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || Boolean(nav.standalone);
}

export function InstallCard() {
  const [promptEvent, setPromptEvent] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    setInstalled(standalone());
    setIos(/iPad|iPhone|iPod/.test(navigator.userAgent));
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPrompt);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) return null;

  return (
    <section className="card-elevated mx-4 rounded-card border border-line bg-surface p-4">
      <h2 className="font-extrabold text-navy">Install Falcon</h2>
      <p className="mt-1 text-sm font-semibold text-muted">
        Put it on your home screen. It opens full screen, and the ads you save stay on this phone.
      </p>
      {promptEvent ? (
        <button
          type="button"
          className={cn(press, "mt-3 h-12 w-full rounded-control bg-brand font-extrabold text-navy shadow-[0_2px_8px_rgb(0_184_208_/_0.3)]")}
          onClick={() => {
            void promptEvent.prompt().then(async () => {
              const choice = await promptEvent.userChoice;
              if (choice.outcome === "accepted") {
                setInstalled(true);
                toast("Falcon is installing");
              }
              setPromptEvent(null);
            });
          }}
        >
          Install
        </button>
      ) : (
        <p className="mt-3 text-sm font-semibold">
          {ios
            ? "In Safari, tap Share, then Add to Home Screen."
            : "In the browser menu, choose Install app or Add to Home Screen."}
        </p>
      )}
    </section>
  );
}
