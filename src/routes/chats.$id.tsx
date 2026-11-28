import { Link, createFileRoute } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ScreenHeader } from "@/components/widgets";
import { clockTime, buyerFollowUp, replyFor, sellerFor } from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chats/$id")({
  validateSearch: (search: Record<string, unknown>) => ({
    draft: typeof search.draft === "string" ? search.draft : "",
  }),
  component: ThreadPage,
});

const QUICK = ["Is this still available?", "What's your last price?", "Can we meet today?"];

function ThreadPage() {
  const { id } = Route.useParams();
  const { draft } = Route.useSearch();
  const thread = useMarket((state) => state.threads.find((item) => item.id === id));
  const listing = useMarket((state) => state.listings.find((item) => item.id === thread?.listingId));
  const profile = useMarket((state) => state.profile);
  const sendMessage = useMarket((state) => state.sendMessage);
  const markRead = useMarket((state) => state.markRead);
  const [text, setText] = useState(draft);
  const end = useRef<HTMLDivElement>(null);
  const replyTimer = useRef<number | null>(null);

  useEffect(() => {
    markRead(id);
  }, [id, markRead, thread?.messages.length]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [thread?.messages.length]);

  useEffect(() => {
    return () => {
      if (replyTimer.current) window.clearTimeout(replyTimer.current);
    };
  }, []);

  if (!thread || !listing) {
    return (
      <div>
        <ScreenHeader title="Chat" />
        <p className="px-4 py-10 text-center text-sm font-bold text-muted">This chat is gone.</p>
      </div>
    );
  }

  const seller = sellerFor(thread.sellerId, profile);
  const name = thread.peerName ?? (listing.sellerId === "me" ? "Buyer" : seller.name);
  const mine = listing.sellerId === "me";

  const send = (body: string) => {
    const value = body.trim();
    if (!value) return;
    sendMessage(thread.id, value, "me");
    setText("");
    const reply = mine ? buyerFollowUp(value, listing) : replyFor(value, listing);
    if (replyTimer.current) window.clearTimeout(replyTimer.current);
    replyTimer.current = window.setTimeout(() => {
      sendMessage(thread.id, reply, "them");
      markRead(thread.id);
    }, 700);
  };

  return (
    <div className="flex h-full flex-col">
      <ScreenHeader
        title={name}
        right={
          <Link to="/listing/$id" params={{ id: listing.id }} className="max-w-28 truncate pr-2 text-xs font-extrabold text-navy">
            View ad
          </Link>
        }
      />
      <Link to="/listing/$id" params={{ id: listing.id }} className="flex items-center gap-3 border-b border-line bg-surface px-4 py-2">
        {listing.images[0] ? (
          <img src={listing.images[0]} alt="" className="size-10 rounded-control object-cover" />
        ) : (
          <span className="grid size-10 place-items-center rounded-control bg-brand-soft text-xs font-extrabold text-navy">Job</span>
        )}
        <span className="min-w-0">
          <span className="block truncate text-sm font-extrabold">{listing.title}</span>
          <span className="block text-xs font-bold text-muted">{listing.area}, {listing.city}</span>
        </span>
      </Link>
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-4">
        {thread.messages.length === 0 ? (
          <p className="text-center text-sm font-semibold text-muted">Say hello about this ad.</p>
        ) : null}
        {thread.messages.map((message) => (
          <div key={message.id} className={cn("flex", message.from === "me" ? "justify-end" : "justify-start")}>
            <div className={cn("bubble rounded-card px-3.5 py-2.5", message.from === "me" ? "bg-navy text-surface shadow-[0_2px_8px_rgb(8_72_152_/_0.2)]" : "border border-line bg-surface text-ink")}>
              <p className="text-sm font-semibold">{message.text}</p>
              <p className={cn("mt-1 text-right text-xs font-bold", message.from === "me" ? "text-brand-soft" : "text-muted")} suppressHydrationWarning>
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
            onClick={() => send(prompt)}
            className="h-9 shrink-0 rounded-full border border-line bg-surface px-3 text-xs font-extrabold text-navy"
          >
            {prompt}
          </button>
        ))}
      </div>
      <form
        className="safe-bottom flex items-center gap-2 border-t border-line bg-paper/95 px-3 pt-2 backdrop-blur-md"
        onSubmit={(event) => {
          event.preventDefault();
          send(text);
        }}
      >
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Write a message"
          className="h-12 min-w-0 flex-1 rounded-control border border-line bg-surface px-3.5 font-semibold outline-none transition-[border-color,box-shadow] focus:border-navy focus:shadow-[0_0_0_3px_rgb(8_72_152_/_0.12)]"
        />
        <button type="submit" aria-label="Send" className="grid size-12 place-items-center rounded-control bg-navy text-surface shadow-[0_2px_8px_rgb(8_72_152_/_0.25)]">
          <Send className="size-5" />
        </button>
      </form>
    </div>
  );
}
