import { Link, createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { FalconSignIn } from "@/components/falcon-sign-in";
import { Avatar, EmptyState, Skeleton, TextLink } from "@/components/widgets";
import { postedAgo, type Thread } from "@/lib/market/catalog";
import { useT } from "@/lib/market/i18n";
import { listThreadsServer } from "@/lib/market/marketplace-api";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/chats/")({ component: ChatsPage });

function ChatsPage() {
  const { t } = useT();
  const viewer = useMarket((state) => state.viewer);
  const [threads, setThreads] = useState<Array<Thread & { listingTitle: string }>>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!viewer.userId) {
      setThreads([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const rows = await listThreadsServer();
      setThreads(rows);
    } catch {
      setThreads([]);
    } finally {
      setLoading(false);
    }
  }, [viewer.userId]);

  useEffect(() => {
    void load();
  }, [load]);

  if (viewer.loaded && !viewer.userId) {
    return (
      <div className="mx-auto max-w-md px-4 py-10">
        <h1 className="mb-2 text-2xl font-bold text-ink">{t("messages")}</h1>
        <p className="mb-4 text-sm text-muted">Sign in to read and reply to buyer/seller chats.</p>
        <FalconSignIn />
      </div>
    );
  }

  const ordered = [...threads].sort((a, b) => {
    const at = a.messages.at(-1)?.at ?? 0;
    const bt = b.messages.at(-1)?.at ?? 0;
    return bt - at;
  });

  return (
    <div className="min-h-full pb-10">
      <div className="mx-auto max-w-4xl md:px-6 md:py-8">
        <header className="sticky top-0 z-20 border-b border-line bg-surface/92 px-4 py-4 backdrop-blur-md md:static md:rounded-t-card md:border md:bg-surface">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-navy uppercase">Falcon</p>
          <h1 className="text-xl font-semibold tracking-tight text-ink">{t("messages")}</h1>
        </header>
        {loading ? (
          <ul className="divide-y divide-line md:border-x md:border-b md:border-line md:bg-surface" aria-busy="true">
            {Array.from({ length: 5 }).map((_, index) => (
              <li key={index} className="flex items-center gap-3 px-4 py-3.5">
                <Skeleton className="size-11 rounded-full" />
                <span className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-3 w-40" />
                  <Skeleton className="h-3 w-full" />
                </span>
              </li>
            ))}
          </ul>
        ) : ordered.length === 0 ? (
          <EmptyState
            icon={<MessageCircle className="size-7" />}
            title="No chats yet"
            body="Open an ad and message the seller. Your conversations appear here."
            action={<TextLink to="/">Browse ads</TextLink>}
          />
        ) : (
          <ul className="divide-y divide-line md:rounded-b-card md:border-x md:border-b md:border-line md:bg-surface">
            {ordered.map((thread) => {
              const name = thread.peerName ?? "Falcon User";
              const last = thread.messages.at(-1);
              return (
                <li key={thread.id}>
                  <Link
                    to="/chats/$id"
                    params={{ id: thread.id }}
                    search={{ draft: "" }}
                    className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-paper active:bg-desk"
                  >
                    <Avatar name={name} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-sm font-bold text-ink">{name}</span>
                        <span className="shrink-0 text-xs text-muted">
                          {last ? postedAgo(last.at) : ""}
                        </span>
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-semibold text-navy">
                        {thread.listingTitle || "Marketplace listing"}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-muted">
                        {last?.text ?? "Start the conversation"}
                      </span>
                    </span>
                    {thread.unread > 0 ? (
                      <span className="grid size-6 place-items-center rounded-full bg-navy font-mono text-xs font-bold text-surface">
                        {thread.unread}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
