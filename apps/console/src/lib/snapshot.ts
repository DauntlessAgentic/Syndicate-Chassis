import { getDashboardSnapshot, type DashboardSnapshot } from "@syndicate/core";

export async function loadSnapshot(): Promise<DashboardSnapshot> {
  const apiUrl = process.env.SYNDICATE_API_URL;
  if (!apiUrl) {
    return getDashboardSnapshot();
  }

  try {
    const response = await fetch(`${apiUrl}/snapshot`, {
      cache: "no-store"
    });

    if (!response.ok) {
      return getDashboardSnapshot();
    }

    return (await response.json()) as DashboardSnapshot;
  } catch {
    return getDashboardSnapshot();
  }
}
