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
  const capacitor = (window as Window & { Capacitor?: { isNativePlatform?: () => boolean; getPlatform?: () => string } }).Capacitor;
  const native = capacitor?.isNativePlatform?.() || capacitor?.getPlatform?.() === "android" || capacitor?.getPlatform?.() === "ios";
  const androidWebView = /Android/i.test(nav.userAgent) && /\bwv\b/i.test(nav.userAgent);
  return Boolean(native || androidWebView || window.matchMedia("(display-mode: standalone)").matches || nav.standalone);
}

export function InstallCard() {
  const [promptEvent, setPromptEvent] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(true);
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
    <section className="mx-4 rounded-card border border-line bg-surface p-4 sm:mx-0">
      <h2 className="text-base font-semibold tracking-tight text-ink">Install Falcon</h2>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        Put it on your home screen. It opens full screen, and the ads you save stay on this phone.
      </p>
      {promptEvent ? (
        <button
          type="button"
          className={cn(press, "mt-3 h-11 w-full rounded-control bg-navy text-sm font-semibold text-surface")}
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
