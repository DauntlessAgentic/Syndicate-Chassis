import type { ServiceStatus } from "@syndicate/core";

export function StatusPill({ label, status }: { label: string; status: ServiceStatus | string }) {
  return (
    <span className="pill">
      <span className={`dot ${status}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
