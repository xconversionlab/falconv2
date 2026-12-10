import { Link, createFileRoute } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { FalconSignIn } from "@/components/falcon-sign-in";
import { ScreenHeader, Skeleton } from "@/components/widgets";
import { clockTime } from "@/lib/market/catalog";
import { getThreadDetailServer, sendThreadMessageServer } from "@/lib/market/marketplace-api";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chats/$id")({
  validateSearch: (search: Record<string, unknown>) => ({
    draft: typeof search.draft === "string" ? search.draft : "",
  }),
  component: ThreadPage,
});

const QUICK = ["Is this still available?", "What's your last price?", "Can we meet today?"];

type ThreadDetail = NonNullable<Awaited<ReturnType<typeof getThreadDetailServer>>>;

function ThreadPage() {
  const { id } = Route.useParams();
  const { draft } = Route.useSearch();
  const viewer = useMarket((state) => state.viewer);

  const [detail, setDetail] = useState<ThreadDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState(draft);
  const [sending, setSending] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    if (!viewer.userId) {
      setLoading(false);
      return;
    }
    try {
      const res = await getThreadDetailServer({ data: { id } });
      setDetail(res);
      await useMarket.getState().hydratePlatform();
    } catch {
      setDetail(null);
    } finally {
      setLoading(false);
    }
  }, [id, viewer.userId]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!viewer.userId) return;
    const timer = window.setInterval(() => {
      void getThreadDetailServer({ data: { id } })
        .then((res) => {
          if (res) setDetail(res);
        })
        .catch(() => undefined);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [id, viewer.userId]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [detail?.thread.messages.length]);

  if (viewer.loaded && !viewer.userId) {
    return (
      <div className="mx-auto max-w-md px-4 py-10">
        <ScreenHeader title="Chat" />
        <p className="mt-4 mb-4 text-sm text-muted">Sign in to view this conversation.</p>
        <FalconSignIn />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl">
        <ScreenHeader title="Chat" />
        <div className="space-y-3 px-4 py-6" aria-busy="true">
          <Skeleton className="ml-auto h-12 w-2/3" />
          <Skeleton className="h-12 w-1/2" />
          <Skeleton className="ml-auto h-16 w-3/4" />
        </div>
      </div>
    );
  }

  if (!detail || !detail.listing) {
    return (
      <div className="mx-auto max-w-3xl">
        <ScreenHeader title="Chat" />
        <p className="px-4 py-10 text-center text-sm font-semibold text-muted">
          This conversation is unavailable.
        </p>
      </div>
    );
  }

  const { thread, listing } = detail;
  const name = thread.peerName || "Falcon User";

  const send = async (body: string) => {
    const value = body.trim();
    if (!value || sending) return;
    setSending(true);
    try {
      await sendThreadMessageServer({ data: { threadId: thread.id, body: value } });
      setText("");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send message");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100dvh-4rem)] max-w-3xl flex-col md:my-4 md:h-[calc(100dvh-7rem)] md:overflow-hidden md:rounded-card md:border md:border-line md:bg-surface">
      <ScreenHeader
        title={name}
        right={
          <Link
            to="/listing/$id"
            params={{ id: listing.id }}
            className="max-w-28 truncate pr-2 text-xs font-semibold text-navy"
          >
            View ad
          </Link>
        }
      />
      <Link
        to="/listing/$id"
        params={{ id: listing.id }}
        className="flex items-center gap-3 border-b border-line bg-surface px-4 py-2.5 hover:bg-paper"
      >
        {listing.images[0] ? (
          <img src={listing.images[0]} alt="" className="size-10 rounded-control object-cover" />
        ) : (
          <span className="grid size-10 place-items-center rounded-control bg-brand-soft text-xs font-bold text-navy">
            Ad
          </span>
        )}
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-ink">{listing.title}</span>
          <span className="block text-xs text-muted">
            {listing.area}, {listing.city}
          </span>
        </span>
      </Link>
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-4">
        {thread.messages.length === 0 ? (
          <p className="text-center text-sm text-muted">Say hello about this ad.</p>
        ) : null}
        {thread.messages.map((message) => (
          <div
            key={message.id}
            className={cn("flex", message.from === "me" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[min(78%,28rem)] px-3.5 py-2.5 text-sm leading-relaxed",
                message.from === "me"
                  ? "rounded-[1.15rem] rounded-br-md bg-navy text-surface"
                  : "rounded-[1.15rem] rounded-bl-md border border-line bg-surface text-ink",
              )}
            >
              <p className="text-sm">{message.text}</p>
              <p
                className={cn(
                  "mt-1 text-right text-[11px]",
                  message.from === "me" ? "text-brand-soft" : "text-muted",
                )}
                suppressHydrationWarning
              >
                {clockTime(message.at)}
              </p>
            </div>
          </div>
        ))}
        <div ref={end} />
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-3 pb-2">
        {QUICK.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={sending}
            onClick={() => void send(prompt)}
            className="h-9 shrink-0 rounded-full border border-line bg-surface px-3 text-xs font-semibold text-navy hover:bg-brand-soft"
          >
            {prompt}
          </button>
        ))}
      </div>
      <form
        className="safe-bottom flex items-center gap-2 border-t border-line bg-paper/95 px-3 py-2 backdrop-blur-md"
        onSubmit={(event) => {
          event.preventDefault();
          void send(text);
        }}
      >
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Write a message"
          className="h-11 min-w-0 flex-1 rounded-control border border-line bg-surface px-3.5 text-sm outline-none transition-[border-color,box-shadow] focus:border-navy focus:shadow-[0_0_0_3px_rgb(10_61_122_/_0.12)]"
        />
        <button
          type="submit"
          disabled={sending}
          aria-label="Send"
          className="grid size-11 place-items-center rounded-control bg-navy text-surface"
        >
          <Send className="size-4" />
        </button>
      </form>
    </div>
  );
}
