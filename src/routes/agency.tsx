import { createFileRoute } from "@tanstack/react-router";
import { AgencyPanel } from "@/components/agency-panel";
import { ScreenHeader } from "@/components/widgets";

export const Route = createFileRoute("/agency")({ component: AgencyPage });

function AgencyPage() {
  return (
    <div className="min-h-full">
      <div className="md:hidden">
        <ScreenHeader title="Falcon Agency" />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8">
        <AgencyPanel />
      </div>
    </div>
  );
}
