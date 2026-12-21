// Lightweight campaign attribution & session tracking for Tourism Board reporting.
// Public-facing pages stay serene and simple while internal attribution captures
// campaign visits -> enquiries -> confirmed bookings -> arrivals -> room nights -> value.

export interface CampaignAttribution {
  campaignCode: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  landingPath: string;
  firstSeenAt: string;
}

const STORAGE_KEY = 'ab_campaign_attribution';
const SESSION_TRACKED_KEY = 'ab_campaign_visits_logged';

export function captureCampaignFromUrl(): CampaignAttribution | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const campaign = params.get('campaign') || params.get('utm_campaign') || '';
    const utmSource = params.get('utm_source') || '';
    const utmMedium = params.get('utm_medium') || '';

    if (campaign || utmSource || utmMedium) {
      const data: CampaignAttribution = {
        campaignCode: campaign || `${utmSource || 'direct'}_${Date.now().toString(36)}`,
        utmSource: utmSource || 'organic',
        utmMedium: utmMedium || 'web',
        utmCampaign: campaign || 'brand_discovery',
        landingPath: window.location.pathname,
        firstSeenAt: new Date().toISOString(),
      };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      trackCampaignVisit(data.campaignCode, data.utmSource, data.utmMedium, window.location.pathname);
      return data;
    }

    const existing = sessionStorage.getItem(STORAGE_KEY);
    return existing ? JSON.parse(existing) : null;
  } catch {
    return null;
  }
}

export function getStoredAttribution(): CampaignAttribution | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function trackCampaignVisit(
  campaignCode: string,
  source = 'direct',
  medium = 'web',
  landingPath = window.location.pathname
): void {
  if (!campaignCode) return;
  try {
    const trackedRaw = sessionStorage.getItem(SESSION_TRACKED_KEY);
    const tracked: string[] = trackedRaw ? JSON.parse(trackedRaw) : [];
    const dedupeKey = `${campaignCode}:${landingPath}`;
    if (tracked.includes(dedupeKey)) return;

    tracked.push(dedupeKey);
    sessionStorage.setItem(SESSION_TRACKED_KEY, JSON.stringify(tracked));

    const apiBase = (import.meta.env && import.meta.env.VITE_API_BASE) || '';
    fetch(`${apiBase}/api/campaigns/visit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        campaignCode,
        source,
        medium,
        landingPath,
        visitedAt: new Date().toISOString(),
      }),
    }).catch(() => {
      // Non-blocking: analytics never interrupts luxury browsing
    });
  } catch {
    // ignore storage/network failures
  }
}
