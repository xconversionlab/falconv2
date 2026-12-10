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
    <div className="min-h-full pb-10">
      <div className="mx-auto max-w-4xl md:px-6 md:py-8">
        <header className="sticky top-0 z-20 border-b border-line bg-paper/95 px-4 py-4 backdrop-blur-md md:static md:rounded-t-card md:border md:bg-surface">
          <h1 className="text-xl font-bold text-ink">Messages</h1>
        </header>
        {ordered.length === 0 ? (
          <EmptyState
            icon={<MessageCircle className="size-7" />}
            title="No chats yet"
            body="Open an ad and message the seller. Your threads appear here."
            action={<TextLink to="/">Browse ads</TextLink>}
          />
        ) : (
          <ul className="divide-y divide-line md:rounded-b-card md:border-x md:border-b md:border-line md:bg-surface">
            {ordered.map((thread) => {
              const listing = listings.find((item) => item.id === thread.listingId);
              const seller = sellerFor(thread.sellerId, profile);
              const name = thread.peerName ?? seller.name;
              const last = thread.messages.at(-1);
              return (
                <li key={thread.id}>
                  <Link
                    to="/chats/$id"
                    params={{ id: thread.id }}
                    search={{ draft: "" }}
                    className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-paper"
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
                        {listing?.title ?? "Ad removed"}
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
