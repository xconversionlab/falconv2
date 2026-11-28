import { Link, createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Avatar, EmptyState, TextLink } from "@/components/widgets";
import { postedAgo, sellerFor } from "@/lib/market/catalog";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/chats/")({ component: ChatsPage });

function ChatsPage() {
  const threads = useMarket((state) => state.threads);
  const listings = useMarket((state) => state.listings);
  const profile = useMarket((state) => state.profile);
  const ordered = [...threads].sort((a, b) => {
    const at = a.messages.at(-1)?.at ?? 0;
    const bt = b.messages.at(-1)?.at ?? 0;
    return bt - at;
  });

  return (
    <div className="min-h-full">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/95 px-4 py-4 backdrop-blur-sm">
        <h1 className="text-xl font-extrabold">Chats</h1>
      </header>
      {ordered.length === 0 ? (
        <EmptyState
          icon={<MessageCircle className="size-7" />}
          title="No chats yet"
          body="Open an ad and message the seller. The thread will land here."
          action={<TextLink to="/">Browse ads</TextLink>}
        />
      ) : (
        <ul>
          {ordered.map((thread) => {
            const listing = listings.find((item) => item.id === thread.listingId);
            const seller = sellerFor(thread.sellerId, profile);
            const name = thread.peerName ?? seller.name;
            const last = thread.messages.at(-1);
            return (
              <li key={thread.id} className="border-b border-line">
                <Link to="/chats/$id" params={{ id: thread.id }} search={{ draft: "" }} className="flex items-center gap-3 px-4 py-3">
                  <Avatar name={name} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate font-extrabold">{name}</span>
                      <span className="shrink-0 text-xs font-bold text-muted">{last ? postedAgo(last.at) : ""}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-bold text-navy">{listing?.title ?? "Ad removed"}</span>
                    <span className="mt-0.5 block truncate text-sm font-semibold text-muted">{last?.text ?? "Start the conversation"}</span>
                  </span>
                  {thread.unread > 0 ? (
                    <span className="grid size-6 place-items-center rounded-full bg-navy text-xs font-extrabold text-surface">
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
  );
}
